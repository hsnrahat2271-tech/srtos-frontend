export type Place = {
  id: string;
  label: string;
  lat: number;
  lon: number;
  source: "anchor" | "osm";
  detail?: string;
};

export const QLD_ANCHORS: Place[] = [
  ["brisbane-central", "Brisbane Central", -27.4663, 153.026],
  ["roma-street", "Roma Street", -27.4664, 153.0182],
  ["queen-street", "Queen Street", -27.4697, 153.0251],
  ["south-bank", "South Bank", -27.4811, 153.0234],
  ["cultural-centre", "Cultural Centre", -27.4787, 153.0207],
  ["fortitude-valley", "Fortitude Valley", -27.4566, 153.0342],
  ["new-farm", "New Farm", -27.4686, 153.0455],
  ["west-end", "West End", -27.4809, 153.0101],
  ["uq-st-lucia", "UQ St Lucia", -27.4975, 153.0137],
  ["toowong-village", "Toowong Village", -27.4856, 152.9927],
  ["indooroopilly", "Indooroopilly", -27.4994, 152.9731],
  ["chermside", "Chermside", -27.3845, 153.0329],
  ["hamilton", "Hamilton", -27.4391, 153.0674],
  ["brisbane-airport", "Brisbane Airport", -27.3942, 153.1218],
  ["carindale", "Carindale", -27.5015, 153.1023],
  ["cleveland", "Cleveland", -27.525, 153.2667],
  ["griffith-nathan", "Griffith University Nathan", -27.5529, 153.0532],
  ["upper-mount-gravatt", "Upper Mount Gravatt", -27.5605, 153.081],
  ["eight-mile-plains", "Eight Mile Plains", -27.5765, 153.1022],
  ["logan-central", "Logan Central", -27.6421, 153.1077],
  ["ipswich", "Ipswich", -27.6146, 152.7609],
  ["petrie", "Petrie", -27.2692, 152.9768],
  ["north-lakes", "North Lakes", -27.24, 153.019],
  ["kippa-ring", "Kippa-Ring", -27.2255, 153.083],
  ["caboolture", "Caboolture", -27.0846, 152.951],
  ["nambour", "Nambour", -26.6265, 152.959],
  ["maroochydore", "Maroochydore", -26.6527, 153.089],
  ["noosa-heads", "Noosa Heads", -26.396, 153.089],
  ["springfield-central", "Springfield Central", -27.677, 152.903],
  ["beenleigh", "Beenleigh", -27.7162, 153.2029],
  ["loganholme", "Loganholme", -27.676, 153.1785],
  ["coomera", "Coomera", -27.853, 153.316],
  ["helensvale", "Helensvale", -27.9257, 153.334],
  ["southport", "Southport", -27.9689, 153.4145],
  ["broadbeach-south", "Broadbeach South", -28.036, 153.431],
  ["robina", "Robina", -28.071, 153.378],
  ["varsity-lakes", "Varsity Lakes", -28.089, 153.399],
  ["capalaba", "Capalaba", -27.523, 153.191],
  ["victoria-point", "Victoria Point", -27.585, 153.281],
].map(([id, label, lat, lon]) => ({
  id: id as string,
  label: label as string,
  lat: lat as number,
  lon: lon as number,
  source: "anchor" as const,
  detail: "Queensland, Australia",
}));

export function searchAnchors(q: string, limit = 6): Place[] {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  const starts = QLD_ANCHORS.filter((a) => a.label.toLowerCase().startsWith(s));
  const contains = QLD_ANCHORS.filter(
    (a) => !starts.includes(a) && a.label.toLowerCase().includes(s),
  );
  return [...starts, ...contains].slice(0, limit);
}
