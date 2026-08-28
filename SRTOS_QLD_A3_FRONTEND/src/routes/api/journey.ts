import { createFileRoute } from "@tanstack/react-router";
import { planJourney, resolvePlace } from "@/lib/gtfs.server";
import type { Place } from "@/lib/anchors";

const cache = new Map<string, { at: number; data: unknown }>();

async function readPlace(
  sp: URLSearchParams,
  prefix: "from" | "to",
): Promise<{ place: Place | null; resolvedFromText: boolean }> {
  const lat = Number(sp.get(`${prefix}Lat`));
  const lon = Number(sp.get(`${prefix}Lon`));
  const label = sp.get(`${prefix}Label`) ?? "";
  const id = sp.get(`${prefix}Id`) ?? "";
  if (Number.isFinite(lat) && Number.isFinite(lon) && lat !== 0 && lon !== 0 && label) {
    return {
      place: { id: id || `${lat},${lon}`, label, lat, lon, source: id ? "anchor" : "osm" },
      resolvedFromText: false,
    };
  }
  const text = sp.get(`${prefix}Text`) ?? "";
  if (text.trim().length >= 2) {
    return { place: await resolvePlace(text), resolvedFromText: true };
  }
  return { place: null, resolvedFromText: false };
}

export const Route = createFileRoute("/api/journey")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const started = Date.now();
        const sp = new URL(request.url).searchParams;
        const [from, to] = await Promise.all([readPlace(sp, "from"), readPlace(sp, "to")]);

        if (!from.place || !to.place) {
          return Response.json(
            {
              error:
                "Could not resolve both locations inside Queensland. Type at least 2 characters and pick or confirm a Queensland place.",
            },
            { status: 400 },
          );
        }

        const key = `${from.place.lat.toFixed(4)},${from.place.lon.toFixed(4)}->${to.place.lat.toFixed(4)},${to.place.lon.toFixed(4)}`;
        const hit = cache.get(key);
        let payload: any;
        if (hit && Date.now() - hit.at < 20_000) {
          payload = { ...(hit.data as object), cached: true };
        } else {
          const plan = await planJourney(from.place, to.place);
          payload = {
            origin: from.place,
            destination: to.place,
            resolvedFromTypedText: from.resolvedFromText || to.resolvedFromText,
            cacheKey: key,
            ...plan,
            cached: false,
          };
          cache.set(key, { at: Date.now(), data: payload });
          if (cache.size > 200) cache.delete(cache.keys().next().value as string);
        }

        const ms = Date.now() - started;
        return Response.json(
          { ...payload, calculationMs: ms, generatedAt: Date.now() },
          {
            headers: {
              "Cache-Control": "public, s-maxage=20, stale-while-revalidate=40",
              "Server-Timing": `journey;dur=${ms}`,
              "X-SRTOS-Response-Time": `${ms}ms`,
            },
          },
        );
      },
    },
  },
});
