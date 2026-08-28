import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import AccountGate from "@/components/AccountGate";
import {
  accountApi,
  type AlertPreferences,
  type Notification,
  type StoredAlert,
} from "@/lib/account-api";

export const Route = createFileRoute("/alerts")({ component: Page });

function Page() {
  return (
    <AccountGate>
      <Alerts />
    </AccountGate>
  );
}

const defaults: AlertPreferences = {
  serviceAlertsEnabled: true,
  delayAlertsEnabled: true,
  vehicleAlertsEnabled: false,
  delayThresholdMinutes: 10,
  quietHoursEnabled: false,
  quietStart: "22:00",
  quietEnd: "06:00",
};

function Alerts() {
  const [p, setP] = useState(defaults);
  const [notes, setNotes] = useState<Notification[]>([]);
  const [storedAlerts, setStoredAlerts] = useState<StoredAlert[]>([]);
  const [live, setLive] = useState<any[]>([]);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  async function load() {
    try {
      const [pr, nr, ar] = await Promise.all([
        accountApi<{ preferences: AlertPreferences }>("/api/alerts/preferences"),
        accountApi<{ notifications: Notification[] }>("/api/notifications"),
        accountApi<{ alerts: StoredAlert[] }>("/api/alerts/stored"),
      ]);
      setP(pr.preferences);
      setNotes(nr.notifications);
      setStoredAlerts(ar.alerts);
    } catch (e: any) {
      setError(e.message);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  async function refreshLive() {
    setMsg("");
    setError("");
    try {
      const r = await fetch("/api/live");
      if (!r.ok) throw new Error("Current Translink alerts could not be loaded.");
      const d = await r.json();
      const alerts = d.alerts || [];
      setLive(alerts);
      const items = alerts.map((a: any) => ({
        sourceKey: `translink-${a.id}`,
        sourceName: "Translink GTFS Realtime",
        routes: Array.isArray(a.routes) ? a.routes : [],
        category: "service_alert",
        title: a.header || "Translink alert",
        message: a.description || "",
        severity: "warning",
      }));
      const out = await accountApi<{ notifications: Notification[] }>(
        "/api/notifications/sync",
        { method: "POST", body: JSON.stringify({ items }) },
      );
      setNotes(out.notifications);
      const stored = await accountApi<{ alerts: StoredAlert[] }>("/api/alerts/stored");
      setStoredAlerts(stored.alerts);
      setMsg("Current Translink alerts stored in MySQL and checked against your saved route services.");
    } catch (e: any) {
      setError(e.message);
    }
  }

  async function save() {
    try {
      const d = await accountApi<{ preferences: AlertPreferences }>("/api/alerts/preferences", {
        method: "PUT",
        body: JSON.stringify(p),
      });
      setP(d.preferences);
      setMsg("Alert preferences saved.");
    } catch (e: any) {
      setError(e.message);
    }
  }

  async function read(id: number) {
    await accountApi(`/api/notifications/${id}/read`, { method: "PATCH" });
    await load();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <h1 className="text-2xl font-bold">Alerts & notifications</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Current source alerts and personal in-app notifications are stored in MySQL. SMS, email and push
        delivery are not claimed.
      </p>
      {error && <p className="mt-3 text-sm text-destructive">{error}</p>}
      {msg && <p className="mt-3 text-sm font-medium text-primary">{msg}</p>}

      <section className="srtos-card mt-5 grid gap-3 p-5">
        <h2 className="font-semibold">Preferences</h2>
        <Toggle label="Service alerts" value={p.serviceAlertsEnabled} set={(v) => setP({ ...p, serviceAlertsEnabled: v })} />
        <Toggle label="Delay alerts" value={p.delayAlertsEnabled} set={(v) => setP({ ...p, delayAlertsEnabled: v })} />
        <Toggle label="Vehicle updates" value={p.vehicleAlertsEnabled} set={(v) => setP({ ...p, vehicleAlertsEnabled: v })} />
        <label className="text-sm">
          Delay threshold (minutes)
          <input
            type="number"
            min={1}
            max={60}
            value={p.delayThresholdMinutes}
            onChange={(e) => setP({ ...p, delayThresholdMinutes: Number(e.target.value) })}
            className="ml-2 w-20 rounded-md border border-input bg-background px-2 py-1"
          />
        </label>
        <Toggle label="Quiet hours" value={p.quietHoursEnabled} set={(v) => setP({ ...p, quietHoursEnabled: v })} />
        {p.quietHoursEnabled && (
          <div className="flex gap-3 text-sm">
            <label>
              From{" "}
              <input
                type="time"
                value={p.quietStart || "22:00"}
                onChange={(e) => setP({ ...p, quietStart: e.target.value })}
                className="rounded border border-input bg-background px-2 py-1"
              />
            </label>
            <label>
              To{" "}
              <input
                type="time"
                value={p.quietEnd || "06:00"}
                onChange={(e) => setP({ ...p, quietEnd: e.target.value })}
                className="rounded border border-input bg-background px-2 py-1"
              />
            </label>
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <button onClick={save} className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            Save preferences
          </button>
          <button onClick={refreshLive} className="rounded-md border border-border px-4 py-2 text-sm font-semibold">
            Check current Translink alerts
          </button>
        </div>
      </section>

      <section className="mt-6">
        <h2 className="font-semibold">Relevant alerts stored in MySQL</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          These are source alerts with no route restriction or a route code matching one of your saved routes.
        </p>
        <div className="mt-3 grid gap-2">
          {storedAlerts.slice(0, 10).map((a) => (
            <article key={a.id} className="srtos-card p-4">
              <p className="font-medium">{a.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{a.message}</p>
              {a.routeCodes.length > 0 && <p className="mt-1 text-xs">Routes: {a.routeCodes.join(", ")}</p>}
            </article>
          ))}
          {storedAlerts.length === 0 && (
            <p className="srtos-card p-4 text-sm text-muted-foreground">
              No relevant source alerts stored yet. Use “Check current Translink alerts”.
            </p>
          )}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="font-semibold">My notifications</h2>
        <div className="mt-3 grid gap-2">
          {notes.map((n) => (
            <article key={n.id} className={`srtos-card p-4 ${n.isRead ? "opacity-70" : ""}`}>
              <div className="flex justify-between gap-3">
                <div>
                  <p className="font-medium">{n.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{n.message}</p>
                  {n.routeCode && <p className="mt-1 text-xs">Route {n.routeCode}</p>}
                </div>
                {!n.isRead && (
                  <button onClick={() => read(n.id)} className="text-xs font-semibold text-primary">
                    Mark read
                  </button>
                )}
              </div>
            </article>
          ))}
          {notes.length === 0 && (
            <p className="srtos-card p-4 text-sm text-muted-foreground">No personal notifications stored yet.</p>
          )}
        </div>
      </section>

      {live.length > 0 && (
        <p className="mt-5 text-xs text-muted-foreground">
          Checked {live.length} current Translink alert{live.length === 1 ? "" : "s"}; source alerts are stored in
          MySQL, while personal notifications are created only when the alert matches the signed-in user's saved
          route codes (or is not route-specific).
        </p>
      )}
    </div>
  );
}

function Toggle({ label, value, set }: { label: string; value: boolean; set: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" checked={value} onChange={(e) => set(e.target.checked)} />
      {label}
    </label>
  );
}
