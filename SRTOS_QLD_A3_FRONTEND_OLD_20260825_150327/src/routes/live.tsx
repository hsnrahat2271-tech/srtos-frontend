import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/live")({
  head: () => ({
    meta: [
      { title: "Live services – SRTOS QLD Brisbane Smart Commute" },
      {
        name: "description",
        content:
          "Live Translink GTFS Realtime board for South East Queensland: vehicles in service, upcoming departures, delays and current alerts.",
      },
      { property: "og:title", content: "Live services – SRTOS QLD" },
      {
        property: "og:description",
        content: "Live South East Queensland vehicles, departures and Translink alerts, refreshed every 30 seconds.",
      },
    ],
  }),
  component: LiveBoard,
});

function LiveBoard() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    let ctrl: AbortController | null = null;
    async function load() {
      ctrl?.abort();
      ctrl = new AbortController();
      try {
        const res = await fetch("/api/live", { signal: ctrl.signal });
        const json = await res.json();
        if (!cancelled) {
          setData(json);
          setError("");
        }
      } catch (e: any) {
        if (!cancelled && e?.name !== "AbortError") setError("Could not reach the live service.");
      }
    }
    void load();
    const id = setInterval(load, 30_000);
    return () => {
      cancelled = true;
      clearInterval(id);
      ctrl?.abort();
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:py-10">
      <h1 className="text-2xl font-bold sm:text-3xl">Live services</h1>
      <p className="mt-2 max-w-3xl text-sm text-muted-foreground">
        Current Translink GTFS Realtime vehicle positions, trip updates and alerts for South East
        Queensland. Refreshed every 30 seconds.
      </p>

      <div className="mt-3 flex flex-wrap gap-2 text-[11px] font-medium">
        <Pill>{data ? `${data.vehicleCount} live vehicles in feed` : "loading…"}</Pill>
        <Pill>{data ? `${data.tripUpdateCount} trip updates` : "—"}</Pill>
        <Pill>
          {data?.feedFetchedAt
            ? `Feed freshness: ${new Date(data.feedFetchedAt).toLocaleTimeString()}`
            : "Feed freshness: —"}
        </Pill>
        <Pill>30 sec refresh</Pill>
        <Pill>{data ? data.dataSource : "—"}</Pill>
        {data?.calculationMs != null && <Pill>{data.calculationMs} ms</Pill>}
      </div>

      {error && (
        <p className="mt-4 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section>
          <h2 className="text-base font-semibold">Vehicles in service</h2>
          <ul className="mt-3 space-y-2">
            {(data?.vehicles ?? []).map((v: any) => (
              <li key={v.id} className="srtos-card flex flex-wrap items-center gap-2 p-3 text-sm">
                <span className="rounded-md bg-primary px-2 py-1 text-xs font-bold text-primary-foreground">
                  {v.routeCode}
                </span>
                <span className="rounded bg-secondary px-2 py-0.5 text-[11px] font-semibold text-secondary-foreground">
                  {v.mode}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{v.routeName}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {v.status}
                    {v.stop ? ` · ${v.stop}` : ""}
                  </span>
                </span>
              </li>
            ))}
            {!data && <li className="text-sm text-muted-foreground">Loading live vehicles…</li>}
          </ul>
        </section>

        <section>
          <h2 className="text-base font-semibold">Upcoming departures</h2>
          <ul className="mt-3 space-y-2">
            {(data?.departures ?? []).map((d: any) => (
              <li key={d.key} className="srtos-card flex flex-wrap items-center gap-2 p-3 text-sm">
                <span className="rounded-md bg-primary px-2 py-1 text-xs font-bold text-primary-foreground">
                  {d.routeCode}
                </span>
                <span className="rounded bg-secondary px-2 py-0.5 text-[11px] font-semibold text-secondary-foreground">
                  {d.mode}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{d.routeName}</span>
                  <span className="block truncate text-xs text-muted-foreground">{d.stop}</span>
                </span>
                <span className="text-right">
                  <span className="block font-semibold">{d.time}</span>
                  <span className="block text-[11px] text-muted-foreground">{d.status}</span>
                </span>
              </li>
            ))}
            {!data && <li className="text-sm text-muted-foreground">Loading trip updates…</li>}
          </ul>
        </section>
      </div>

      <section className="mt-8">
        <h2 className="text-base font-semibold">Current Translink alerts</h2>
        <ul className="mt-3 space-y-2">
          {(data?.alerts ?? []).map((a: any) => (
            <li key={a.id} className="srtos-card p-3">
              <p className="text-sm font-medium">{a.header}</p>
              <p className="mt-1 text-xs text-muted-foreground">{a.description}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Effect: {a.effect}
                {a.routes.length > 0 ? ` · Routes: ${a.routes.join(", ")}` : ""}
              </p>
            </li>
          ))}
          {data && (data.alerts ?? []).length === 0 && (
            <li className="text-sm text-muted-foreground">No current alerts published.</li>
          )}
        </ul>
      </section>
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-card px-2.5 py-1 text-muted-foreground">
      {children}
    </span>
  );
}
