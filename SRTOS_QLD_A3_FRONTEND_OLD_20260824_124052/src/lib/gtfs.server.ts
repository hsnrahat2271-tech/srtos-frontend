import GtfsRealtimeBindings from "gtfs-realtime-bindings";
import rawIndex from "../data/gtfs-index.json";
import { QLD_ANCHORS, type Place } from "./anchors";

/* ------------------------------------------------------------------ *
 * Static GTFS index (derived from the official Translink SEQ_GTFS.zip
 * published at https://gtfsrt.api.translink.com.au/GTFS/SEQ_GTFS.zip)
 * ------------------------------------------------------------------ */

type Pattern = { r: string; d: number; h: string; n: number; s: string[]; o: number[] };
type Index = {
  routes: Record<string, [string, string, number]>;
  stops: Record<string, [string, number, number]>;
  patterns: Pattern[];
  starts: Record<string, [number, number][]>;
  feed: string;
};

const IDX = rawIndex as unknown as Index;

export const GTFS_FEED_LABEL = "Translink SEQ GTFS (official static feed)";

const MODES: Record<number, string> = { 0: "Tram", 1: "Train", 2: "Train", 3: "Bus", 4: "Ferry" };
export function modeOf(routeType: number) {
  return MODES[routeType] ?? "Bus";
}

const BRISBANE_OFFSET_MS = 10 * 60 * 60 * 1000; // Australia/Brisbane, no DST

export function brisbaneNow(now = Date.now()) {
  const shifted = new Date(now + BRISBANE_OFFSET_MS);
  const secs =
    shifted.getUTCHours() * 3600 + shifted.getUTCMinutes() * 60 + shifted.getUTCSeconds();
  const midnightUtcMs = now - secs * 1000 - (now % 1000);
  // 0 = Monday .. 6 = Sunday
  const weekday = (shifted.getUTCDay() + 6) % 7;
  return { secs, midnightUtcMs, weekday };
}

export function fmtBrisbane(ms: number) {
  const d = new Date(ms + BRISBANE_OFFSET_MS);
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

function haversine(aLat: number, aLon: number, bLat: number, bLon: number) {
  const p = Math.PI / 180;
  const x =
    0.5 -
    Math.cos((bLat - aLat) * p) / 2 +
    (Math.cos(aLat * p) * Math.cos(bLat * p) * (1 - Math.cos((bLon - aLon) * p))) / 2;
  return 12742000 * Math.asin(Math.sqrt(x));
}

function nearbyStops(lat: number, lon: number, radius: number) {
  const out = new Map<string, number>();
  const dLat = radius / 111000 + 0.001;
  const dLon = dLat / Math.max(0.2, Math.cos((lat * Math.PI) / 180));
  for (const [id, s] of Object.entries(IDX.stops)) {
    if (Math.abs(s[1] - lat) > dLat || Math.abs(s[2] - lon) > dLon) continue;
    const dist = haversine(lat, lon, s[1], s[2]);
    if (dist <= radius) out.set(id, dist);
  }
  return out;
}

/* ------------------------------------------------------------------ *
 * GTFS Realtime feeds (protobuf) with 30s memory cache
 * ------------------------------------------------------------------ */

const RT_BASE = "https://gtfsrt.api.translink.com.au/api/realtime/SEQ";
type FeedName = "TripUpdates" | "VehiclePositions" | "Alerts";

type FeedEntry = { at: number; entities: any[] };
const feedCache = new Map<FeedName, FeedEntry>();
const FEED_TTL = 30_000;
const FEED_STALE_MAX = 5 * 60_000;

export async function getFeed(name: FeedName): Promise<{
  entities: any[];
  fetchedAt: number;
  live: boolean;
  cached: boolean;
}> {
  const hit = feedCache.get(name);
  if (hit && Date.now() - hit.at < FEED_TTL) {
    return { entities: hit.entities, fetchedAt: hit.at, live: true, cached: true };
  }
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    const res = await fetch(`${RT_BASE}/${name}`, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`upstream ${res.status}`);
    const buf = new Uint8Array(await res.arrayBuffer());
    const msg = GtfsRealtimeBindings.transit_realtime.FeedMessage.decode(buf);
    const entities = (msg.entity ?? []) as any[];
    const entry = { at: Date.now(), entities };
    feedCache.set(name, entry);
    return { entities, fetchedAt: entry.at, live: true, cached: false };
  } catch {
    if (hit && Date.now() - hit.at < FEED_STALE_MAX) {
      return { entities: hit.entities, fetchedAt: hit.at, live: false, cached: true };
    }
    return { entities: [], fetchedAt: 0, live: false, cached: false };
  }
}

const num = (v: any): number => (typeof v === "object" && v !== null ? Number(v) : Number(v ?? 0));

/* ------------------------------------------------------------------ *
 * Alerts
 * ------------------------------------------------------------------ */

export type AlertItem = {
  id: string;
  header: string;
  description: string;
  routes: string[];
  effect: string;
};

function textOf(t: any): string {
  return t?.translation?.[0]?.text ?? "";
}

export function buildAlerts(entities: any[]): AlertItem[] {
  return entities
    .filter((e) => e.alert)
    .map((e) => {
      const routeIds: string[] = (e.alert.informedEntity ?? [])
        .map((i: any) => i.routeId)
        .filter(Boolean);
      const codes = Array.from(
        new Set(routeIds.map((r) => IDX.routes[r]?.[0]).filter(Boolean) as string[]),
      );
      return {
        id: String(e.id),
        header: textOf(e.alert.headerText) || "Translink service notice",
        description: textOf(e.alert.descriptionText),
        routes: codes.slice(0, 12),
        effect: String(e.alert.effect ?? "UNKNOWN_EFFECT").replace(/_/g, " ").toLowerCase(),
        _routeIds: routeIds,
      } as AlertItem & { _routeIds: string[] };
    });
}

/* ------------------------------------------------------------------ *
 * Live board
 * ------------------------------------------------------------------ */

export async function buildLiveBoard() {
  const started = Date.now();
  const [vp, tu, al] = await Promise.all([
    getFeed("VehiclePositions"),
    getFeed("TripUpdates"),
    getFeed("Alerts"),
  ]);

  const vehicles = vp.entities
    .filter((e) => e.vehicle?.position)
    .map((e) => {
      const rid = e.vehicle.trip?.routeId as string | undefined;
      const r = rid ? IDX.routes[rid] : undefined;
      const stopId = e.vehicle.stopId as string | undefined;
      return {
        id: String(e.id),
        routeCode: r?.[0] ?? "—",
        routeName: r?.[1] ?? "Translink service",
        mode: modeOf(r?.[2] ?? 3),
        lat: e.vehicle.position.latitude as number,
        lon: e.vehicle.position.longitude as number,
        status: String(e.vehicle.currentStatus ?? "IN TRANSIT").replace(/_/g, " ").toLowerCase(),
        stop: stopId ? (IDX.stops[stopId]?.[0] ?? "") : "",
        label: String(e.vehicle.vehicle?.label ?? ""),
        updatedAt: num(e.vehicle.timestamp) * 1000,
      };
    })
    .filter((v) => v.routeCode !== "—")
    .slice(0, 18);

  const nowMs = Date.now();
  const seen = new Set<string>();
  const departures: any[] = [];
  for (const e of tu.entities) {
    const upd = e.tripUpdate;
    if (!upd) continue;
    const rid = upd.trip?.routeId as string | undefined;
    const r = rid ? IDX.routes[rid] : undefined;
    if (!r) continue;
    for (const stu of upd.stopTimeUpdate ?? []) {
      const t = num(stu.departure?.time || stu.arrival?.time) * 1000;
      if (!t || t < nowMs - 60_000 || t > nowMs + 75 * 60_000) continue;
      const stopId = String(stu.stopId ?? "");
      const stop = IDX.stops[stopId]?.[0];
      if (!stop) continue;
      const key = `${rid}|${stopId}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const delay = num(stu.departure?.delay ?? stu.arrival?.delay);
      departures.push({
        key,
        routeCode: r[0],
        routeName: r[1],
        mode: modeOf(r[2]),
        stop,
        timeMs: t,
        time: fmtBrisbane(t),
        delayMin: Math.round(delay / 60),
        status: describeDelay(delay, stu.scheduleRelationship),
      });
      break;
    }
    if (departures.length >= 60) break;
  }
  departures.sort((a, b) => a.timeMs - b.timeMs);

  return {
    live: vp.live && tu.live,
    dataSource: vp.live && tu.live ? "Translink GTFS Realtime (live)" : "Cached Translink feed",
    feedFetchedAt: Math.max(vp.fetchedAt, tu.fetchedAt),
    vehicleCount: vp.entities.length,
    tripUpdateCount: tu.entities.length,
    vehicles,
    departures: departures.slice(0, 24),
    alerts: buildAlerts(al.entities).slice(0, 10),
    calculationMs: Date.now() - started,
  };
}

function describeDelay(delaySec: number, rel?: any) {
  const r = String(rel ?? "");
  if (r === "SKIPPED" || r === "CANCELED" || r === "3") return "Cancelled";
  if (delaySec > 300) return `Delayed ${Math.round(delaySec / 60)} min`;
  if (delaySec > 90) return `Running ${Math.round(delaySec / 60)} min late`;
  if (delaySec < -90) return `Early ${Math.abs(Math.round(delaySec / 60))} min`;
  return "On time";
}

/* ------------------------------------------------------------------ *
 * Journey planning
 * ------------------------------------------------------------------ */

export type TransitOption = ReturnType<typeof emptyOption>;
function emptyOption() {
  return {
    routeId: "",
    routeCode: "",
    routeName: "",
    mode: "Bus",
    headsign: "",
    boardStop: "",
    alightStop: "",
    boardLat: 0,
    boardLon: 0,
    alightLat: 0,
    alightLon: 0,
    walkToStopM: 0,
    walkFromStopM: 0,
    durationMin: 0,
    stopsCount: 0,
    live: false,
    status: "Scheduled",
    delayMin: 0,
    departures: [] as { time: string; arrival: string; live: boolean; status: string }[],
    geometry: [] as [number, number][],
    vehicle: null as null | { lat: number; lon: number; label: string },
    alerts: [] as AlertItem[],
  };
}

function scheduledDepartures(rid: string, dir: number, offset: number, count: number) {
  const { secs, midnightUtcMs, weekday } = brisbaneNow();
  const list = IDX.starts[`${rid}|${dir}`] ?? [];
  const out: number[] = [];
  for (const [start, mask] of list) {
    if (mask && !(mask & (1 << weekday))) continue;
    const dep = start + offset;
    if (dep >= secs - 60) out.push(midnightUtcMs + dep * 1000);
  }
  out.sort((a, b) => a - b);
  return out.slice(0, count);
}

export async function planJourney(origin: Place, destination: Place) {
  const started = Date.now();
  const [road, transit] = await Promise.all([
    roadRoutes(origin, destination),
    transitOptions(origin, destination),
  ]);
  return { ...transit, road, calculationMs: Date.now() - started };
}

async function roadRoutes(o: Place, d: Place) {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    const url = `https://router.project-osrm.org/route/v1/driving/${o.lon},${o.lat};${d.lon},${d.lat}?alternatives=true&steps=true&overview=full&geometries=geojson`;
    const res = await fetch(url, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error("osrm");
    const json: any = await res.json();
    return (json.routes ?? []).slice(0, 2).map((r: any, i: number) => ({
      name: i === 0 ? "Fastest road route" : "Alternative road route",
      durationMin: Math.round(r.duration / 60),
      distanceKm: Math.round(r.distance / 100) / 10,
      steps: (r.legs?.[0]?.steps ?? [])
        .map((s: any) => {
          const road = s.name || s.ref || "";
          const man = `${s.maneuver?.type ?? "continue"}${s.maneuver?.modifier ? " " + s.maneuver.modifier : ""}`;
          return `${man}${road ? ` onto ${road}` : ""} (${Math.round(s.distance)} m)`;
        })
        .slice(0, 12),
      geometry: (r.geometry?.coordinates ?? []).map((c: number[]) => [c[1], c[0]] as [
        number,
        number,
      ]),
    }));
  } catch {
    return [];
  }
}

async function transitOptions(origin: Place, destination: Place) {
  const isAnchor = (p: Place) => QLD_ANCHORS.some((a) => a.id === p.id);
  const maxRadius = isAnchor(origin) && isAnchor(destination) ? 1200 : 2500;

  let originStops = nearbyStops(origin.lat, origin.lon, 900);
  let destStops = nearbyStops(destination.lat, destination.lon, 900);
  if (originStops.size === 0) originStops = nearbyStops(origin.lat, origin.lon, maxRadius);
  if (destStops.size === 0) destStops = nearbyStops(destination.lat, destination.lon, maxRadius);

  if (originStops.size === 0 || destStops.size === 0) {
    return {
      transit: [] as TransitOption[],
      transitNote:
        "No verified Translink stop found within 2.5 km of one of the selected points, so no public-transport match is shown for this journey.",
      live: false,
      feedFetchedAt: 0,
    };
  }

  type Candidate = { p: Pattern; cost: number; bi: number; ai: number; bd: number; ad: number };
  const candidates: Candidate[] = [];
  for (const p of IDX.patterns) {
    let best: Candidate | null = null;
    const firstOrigin = new Map<string, number>();
    for (let i = 0; i < p.s.length; i++) {
      const id = p.s[i]!;
      if (originStops.has(id) && !firstOrigin.has(id)) firstOrigin.set(id, i);
      if (destStops.has(id)) {
        for (const [oid, oi] of firstOrigin) {
          if (oi >= i) continue;
          const bd = originStops.get(oid)!;
          const ad = destStops.get(id)!;
          const ride = (p.o[i]! - p.o[oi]!) / 60;

          const cost = bd + ad + ride * 55;
          if (!best || cost < best.cost) best = { p, cost, bi: oi, ai: i, bd, ad };
        }
      }
    }
    if (best) candidates.push(best);
  }
  candidates.sort((a, b) => a.cost - b.cost);

  const chosen: Candidate[] = [];
  const seenRoute = new Set<string>();
  for (const c of candidates) {
    if (seenRoute.has(c.p.r)) continue;
    seenRoute.add(c.p.r);
    chosen.push(c);
    if (chosen.length === 3) break;
  }

  if (chosen.length === 0) {
    return {
      transit: [] as TransitOption[],
      transitNote:
        "Current Translink GTFS data has no single-service route between the nearest verified stops for this journey.",
      live: false,
      feedFetchedAt: 0,
    };
  }

  const [tu, vp, al] = await Promise.all([
    getFeed("TripUpdates"),
    getFeed("VehiclePositions"),
    getFeed("Alerts"),
  ]);
  const allAlerts = buildAlerts(al.entities) as (AlertItem & { _routeIds: string[] })[];
  const nowMs = Date.now();

  const transit: TransitOption[] = chosen.map((c) => {
    const opt = emptyOption();
    const route = IDX.routes[c.p.r] ?? ["", "", 3];
    const board = IDX.stops[c.p.s[c.bi]!];
    const alight = IDX.stops[c.p.s[c.ai]!];
    const rideSec = c.p.o[c.ai]! - c.p.o[c.bi]!;

    opt.routeId = c.p.r;
    opt.routeCode = route[0] || c.p.r;
    opt.routeName = route[1];
    opt.mode = modeOf(route[2]);
    opt.headsign = c.p.h || route[1];
    opt.boardStop = board?.[0] ?? "";
    opt.alightStop = alight?.[0] ?? "";
    opt.boardLat = board?.[1] ?? 0;
    opt.boardLon = board?.[2] ?? 0;
    opt.alightLat = alight?.[1] ?? 0;
    opt.alightLon = alight?.[2] ?? 0;
    opt.walkToStopM = Math.round(c.bd);
    opt.walkFromStopM = Math.round(c.ad);
    opt.durationMin = Math.max(1, Math.round(rideSec / 60));
    opt.stopsCount = c.ai - c.bi;
    opt.geometry = c.p.s
      .slice(c.bi, c.ai + 1)
      .map((id) => IDX.stops[id])
      .filter(Boolean)
      .map((s) => [s![1], s![2]] as [number, number]);

    // Live TripUpdates matching this route + boarding stop
    const boardId = c.p.s[c.bi]!;
    const liveDeps: { t: number; delay: number; status: string }[] = [];
    for (const e of tu.entities) {
      const upd = e.tripUpdate;
      if (!upd || upd.trip?.routeId !== c.p.r) continue;
      for (const stu of upd.stopTimeUpdate ?? []) {
        if (String(stu.stopId ?? "") !== boardId) continue;
        const t = num(stu.departure?.time || stu.arrival?.time) * 1000;
        if (!t || t < nowMs - 120_000) continue;
        const delay = num(stu.departure?.delay ?? stu.arrival?.delay);
        liveDeps.push({ t, delay, status: describeDelay(delay, stu.scheduleRelationship) });
      }
    }
    liveDeps.sort((a, b) => a.t - b.t);

    if (liveDeps.length && tu.live) {
      opt.live = true;
      opt.status = liveDeps[0]!.status;
      opt.delayMin = Math.round(liveDeps[0]!.delay / 60);
      opt.departures = liveDeps.slice(0, 3).map((d) => ({
        time: fmtBrisbane(d.t),
        arrival: fmtBrisbane(d.t + rideSec * 1000 + d.delay * 0),
        live: true,
        status: d.status,
      }));
    } else {
      const sched = scheduledDepartures(c.p.r, c.p.d, c.p.o[c.bi]!, 3);
      opt.status = "Scheduled (no live update for this stop yet)";
      opt.departures = sched.map((t) => ({
        time: fmtBrisbane(t),
        arrival: fmtBrisbane(t + rideSec * 1000),
        live: false,
        status: "Scheduled",
      }));
    }

    // Live vehicle for this route
    for (const e of vp.entities) {
      if (e.vehicle?.trip?.routeId === c.p.r && e.vehicle.position) {
        opt.vehicle = {
          lat: e.vehicle.position.latitude,
          lon: e.vehicle.position.longitude,
          label: String(e.vehicle.vehicle?.label ?? opt.routeCode),
        };
        break;
      }
    }

    opt.alerts = allAlerts
      .filter((a) => a._routeIds.includes(c.p.r))
      .map(({ id, header, description, routes, effect }) => ({
        id,
        header,
        description,
        routes,
        effect,
      }));
    return opt;
  });

  return {
    transit,
    transitNote: "",
    live: tu.live,
    feedFetchedAt: tu.fetchedAt,
  };
}

/* ------------------------------------------------------------------ *
 * Queensland-only geocoding
 * ------------------------------------------------------------------ */

const QLD_VIEWBOX = "137.9,-29.2,153.6,-9.1";
const geoCache = new Map<string, { at: number; data: Place[] }>();

function inQueensland(lat: number, lon: number) {
  return lat <= -9 && lat >= -29.3 && lon >= 137.9 && lon <= 154.0;
}

export async function geocodeQld(q: string): Promise<Place[]> {
  const query = q.trim();
  if (query.length < 2) return [];
  const key = query.toLowerCase();
  const hit = geoCache.get(key);
  if (hit && Date.now() - hit.at < 10 * 60_000) return hit.data;

  const anchors = QLD_ANCHORS.filter((a) => a.label.toLowerCase().includes(key)).slice(0, 6);
  let osm: Place[] = [];
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    const url =
      `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=15` +
      `&countrycodes=au&bounded=1&viewbox=${QLD_VIEWBOX}&q=${encodeURIComponent(`${query}, Queensland, Australia`)}`;
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        "User-Agent": "SRTOS-QLD/1.0 (INF302 Assessment 2 student project)",
        Accept: "application/json",
      },
    });
    clearTimeout(timer);
    if (res.ok) {
      const json: any[] = await res.json();
      osm = json
        .filter((r) => {
          const st = String(r.address?.state ?? "").toLowerCase();
          const lat = Number(r.lat);
          const lon = Number(r.lon);
          return st.includes("queensland") && inQueensland(lat, lon);
        })
        .map((r) => ({
          id: `osm-${r.osm_type}-${r.osm_id}`,
          label: String(r.display_name).split(",").slice(0, 2).join(",").trim(),
          detail: String(r.display_name),
          lat: Number(r.lat),
          lon: Number(r.lon),
          source: "osm" as const,
        }));
    }
  } catch {
    osm = [];
  }

  const seen = new Set<string>();
  const merged: Place[] = [];
  for (const p of [...anchors, ...osm]) {
    const k = `${p.label}|${p.lat.toFixed(3)}|${p.lon.toFixed(3)}`;
    if (seen.has(k)) continue;
    seen.add(k);
    merged.push(p);
    if (merged.length === 10) break;
  }
  geoCache.set(key, { at: Date.now(), data: merged });
  return merged;
}

export async function resolvePlace(text: string): Promise<Place | null> {
  const results = await geocodeQld(text);
  return results[0] ?? null;
}
