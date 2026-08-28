import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';

const [,, gtfsDirArg, outArg] = process.argv;
if (!gtfsDirArg || !outArg) {
  console.error('Usage: node build-gtfs-index.mjs <extracted-gtfs-dir> <output-json>');
  process.exit(2);
}
const gtfsDir = path.resolve(gtfsDirArg);
const outFile = path.resolve(outArg);

function parseCsvLine(line) {
  const out = [];
  let cur = '';
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"') {
        if (line[i + 1] === '"') { cur += '"'; i++; }
        else quoted = false;
      } else cur += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { out.push(cur); cur = ''; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}

async function forEachCsv(fileName, callback) {
  const file = path.join(gtfsDir, fileName);
  if (!fs.existsSync(file)) throw new Error(`Required GTFS file is missing: ${fileName}`);
  const input = fs.createReadStream(file, { encoding: 'utf8' });
  const rl = readline.createInterface({ input, crlfDelay: Infinity });
  let headers = null;
  for await (let line of rl) {
    if (!headers) {
      line = line.replace(/^\uFEFF/, '');
      headers = parseCsvLine(line);
      continue;
    }
    if (!line) continue;
    const fields = parseCsvLine(line);
    const row = Object.create(null);
    for (let i = 0; i < headers.length; i++) row[headers[i]] = fields[i] ?? '';
    await callback(row);
  }
}

function parseTime(value) {
  if (!value) return null;
  const m = /^(\d+):(\d{2}):(\d{2})$/.exec(value.trim());
  if (!m) return null;
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
}

function safeNumber(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

console.log('Building compact static GTFS index from official Translink SEQ feed...');

const serviceMasks = new Map();
if (fs.existsSync(path.join(gtfsDir, 'calendar.txt'))) {
  await forEachCsv('calendar.txt', (r) => {
    let mask = 0;
    const days = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];
    days.forEach((d, i) => { if (String(r[d]) === '1') mask |= (1 << i); });
    serviceMasks.set(r.service_id, mask || 127);
  });
}

// Services that only appear in calendar_dates still need a usable mask.
if (fs.existsSync(path.join(gtfsDir, 'calendar_dates.txt'))) {
  await forEachCsv('calendar_dates.txt', (r) => {
    if (!serviceMasks.has(r.service_id)) serviceMasks.set(r.service_id, 127);
  });
}

const routes = Object.create(null);
await forEachCsv('routes.txt', (r) => {
  if (!r.route_id) return;
  const shortName = (r.route_short_name || r.route_id || '').trim();
  const longName = (r.route_long_name || shortName || 'Translink service').trim();
  routes[r.route_id] = [shortName, longName, safeNumber(r.route_type, 3)];
});
console.log(`Routes: ${Object.keys(routes).length}`);

const stops = Object.create(null);
await forEachCsv('stops.txt', (r) => {
  if (!r.stop_id) return;
  const lat = Number(r.stop_lat), lon = Number(r.stop_lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
  stops[r.stop_id] = [(r.stop_name || r.stop_id).trim(), lat, lon];
});
console.log(`Stops: ${Object.keys(stops).length}`);

const trips = new Map();
await forEachCsv('trips.txt', (r) => {
  if (!r.trip_id || !r.route_id) return;
  trips.set(r.trip_id, {
    routeId: r.route_id,
    serviceId: r.service_id || '',
    dir: safeNumber(r.direction_id, 0),
    headsign: (r.trip_headsign || '').trim(),
  });
});
console.log(`Trips: ${trips.size}`);

const patterns = [];
const patternKeys = new Set();
const starts = Object.create(null);
let currentTripId = null;
let currentRows = [];
let processedTrips = 0;
let nonContiguous = 0;
const finalized = new Set();

function finishTrip(tripId, rows) {
  if (!tripId || rows.length < 2) return;
  const meta = trips.get(tripId);
  if (!meta || !routes[meta.routeId]) return;
  rows.sort((a,b) => a.seq - b.seq);
  const usable = rows.filter(x => x.stopId && stops[x.stopId] && x.time != null);
  if (usable.length < 2) return;
  const start = usable[0].time;
  const stopIds = usable.map(x => x.stopId);
  const offsets = usable.map(x => Math.max(0, x.time - start));
  const patternKey = `${meta.routeId}\u001f${meta.dir}\u001f${stopIds.join('\u001e')}`;
  if (!patternKeys.has(patternKey)) {
    patternKeys.add(patternKey);
    patterns.push({ r: meta.routeId, d: meta.dir, h: meta.headsign, n: stopIds.length, s: stopIds, o: offsets });
  }
  const startKey = `${meta.routeId}|${meta.dir}`;
  if (!starts[startKey]) starts[startKey] = [];
  const mask = serviceMasks.get(meta.serviceId) ?? 127;
  starts[startKey].push([start, mask]);
  processedTrips++;
}

await forEachCsv('stop_times.txt', (r) => {
  const tripId = r.trip_id;
  if (!tripId) return;
  if (currentTripId !== null && tripId !== currentTripId) {
    finishTrip(currentTripId, currentRows);
    finalized.add(currentTripId);
    currentRows = [];
    if (finalized.has(tripId)) nonContiguous++;
  }
  currentTripId = tripId;
  const t = parseTime(r.departure_time) ?? parseTime(r.arrival_time);
  currentRows.push({
    stopId: r.stop_id,
    seq: safeNumber(r.stop_sequence, currentRows.length),
    time: t,
  });
});
finishTrip(currentTripId, currentRows);

if (nonContiguous > 0) {
  console.warn(`WARNING: ${nonContiguous} non-contiguous trip blocks were detected in stop_times.txt; index remains usable but may contain duplicate service starts.`);
}

for (const key of Object.keys(starts)) {
  starts[key].sort((a,b) => a[0] - b[0]);
  // Deduplicate exact start/mask pairs to keep the JSON compact.
  const dedup = [];
  let prev = null;
  for (const pair of starts[key]) {
    const k = `${pair[0]}|${pair[1]}`;
    if (k !== prev) dedup.push(pair);
    prev = k;
  }
  starts[key] = dedup;
}

const index = {
  routes,
  stops,
  patterns,
  starts,
  feed: `Translink SEQ_GTFS.zip static index generated ${new Date().toISOString()}`,
};
fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify(index));
const stats = fs.statSync(outFile);
console.log(`Patterns: ${patterns.length}`);
console.log(`Processed timetable trips: ${processedTrips}`);
console.log(`Output: ${outFile}`);
console.log(`Output bytes: ${stats.size}`);
if (!Object.keys(routes).length || !Object.keys(stops).length || !patterns.length || !Object.keys(starts).length) {
  throw new Error('Generated GTFS index is incomplete.');
}
console.log('GTFS INDEX GENERATION: PASS');
