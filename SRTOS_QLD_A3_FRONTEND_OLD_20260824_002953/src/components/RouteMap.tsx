import { useEffect, useRef } from "react";

type LatLng = [number, number];

export type RouteMapProps = {
  origin: { lat: number; lon: number; label: string } | null;
  destination: { lat: number; lon: number; label: string } | null;
  road: LatLng[];
  transit: LatLng[];
  vehicle: { lat: number; lon: number; label: string } | null;
};

export default function RouteMap(props: RouteMapProps) {
  const holder = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const layerRef = useRef<any>(null);
  const LRef = useRef<any>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !holder.current || mapRef.current) return;
      LRef.current = L;
      const map = L.map(holder.current, { scrollWheelZoom: false }).setView(
        [-27.4698, 153.0251],
        12,
      );
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);
      mapRef.current = map;
      layerRef.current = L.layerGroup().addTo(map);
      draw();
    })();
    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function draw() {
    const L = LRef.current;
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!L || !map || !layer) return;
    layer.clearLayers();
    const bounds: LatLng[] = [];

    if (props.road.length > 1) {
      L.polyline(props.road, { color: "#64748b", weight: 4, opacity: 0.75, dashArray: "8 8" }).addTo(
        layer,
      );
      bounds.push(...props.road);
    }
    if (props.transit.length > 1) {
      L.polyline(props.transit, { color: "#0f766e", weight: 6, opacity: 0.95 }).addTo(layer);
      bounds.push(...props.transit);
    }
    const pin = (lat: number, lon: number, text: string, color: string) =>
      L.marker([lat, lon], {
        icon: L.divIcon({
          className: "",
          html: `<span style="display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:9999px;background:${color};color:#fff;font:600 11px/1 system-ui;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.35)">${text}</span>`,
          iconSize: [26, 26],
          iconAnchor: [13, 13],
        }),
      }).addTo(layer);

    if (props.origin) {
      pin(props.origin.lat, props.origin.lon, "A", "#166534").bindPopup(
        `FROM: ${props.origin.label}`,
      );
      bounds.push([props.origin.lat, props.origin.lon]);
    }
    if (props.destination) {
      pin(props.destination.lat, props.destination.lon, "B", "#b45309").bindPopup(
        `TO: ${props.destination.label}`,
      );
      bounds.push([props.destination.lat, props.destination.lon]);
    }
    if (props.vehicle) {
      pin(props.vehicle.lat, props.vehicle.lon, "▲", "#0369a1").bindPopup(
        `Live vehicle ${props.vehicle.label}`,
      );
      bounds.push([props.vehicle.lat, props.vehicle.lon]);
    }
    if (bounds.length > 1) map.fitBounds(L.latLngBounds(bounds).pad(0.15));
    else if (bounds.length === 1) map.setView(bounds[0], 14);
    setTimeout(() => map.invalidateSize(), 60);
  }

  useEffect(() => {
    draw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    props.origin?.lat,
    props.origin?.lon,
    props.destination?.lat,
    props.destination?.lon,
    props.road.length,
    props.transit.length,
    props.vehicle?.lat,
    props.vehicle?.lon,
  ]);

  return <div ref={holder} className="h-[320px] w-full sm:h-[420px]" />;
}
