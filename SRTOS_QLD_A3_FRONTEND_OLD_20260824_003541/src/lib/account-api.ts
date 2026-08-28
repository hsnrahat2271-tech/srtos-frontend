export const ACCOUNT_API_BASE = (import.meta.env.VITE_ACCOUNT_API_URL || "http://localhost:4173").replace(/\/$/, "");

export class AccountApiError extends Error {
  status: number;
  constructor(message: string, status: number) { super(message); this.status = status; }
}

export async function accountApi<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${ACCOUNT_API_BASE}${path}`, {
    ...init,
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(init.headers || {}) },
  });
  let data: any = {};
  try { data = await res.json(); } catch { /* keep empty */ }
  if (!res.ok) throw new AccountApiError(data.error || `Request failed (${res.status})`, res.status);
  return data as T;
}

export type Profile = { userId:number; email:string; displayName:string; phone?:string|null; occupation?:string|null; homeLocation?:string|null };
export type SavedRoute = {
  id:number; routeName:string; originLabel:string; originLat:number; originLon:number;
  destinationLabel:string; destinationLat:number; destinationLon:number; routeCodes:string[];
  journeySnapshot?:unknown; isFavourite:boolean; usageCount:number; lastUsedAt?:string|null;
};
export type AlertPreferences = {
  serviceAlertsEnabled:boolean; delayAlertsEnabled:boolean; vehicleAlertsEnabled:boolean;
  delayThresholdMinutes:number; quietHoursEnabled:boolean; quietStart?:string|null; quietEnd?:string|null;
};
export type Notification = { id:number; sourceKey:string; routeCode?:string|null; category:string; title:string; message:string; severity:string; isRead:boolean; occurredAt?:string };
export type StoredAlert = {
  id:number; sourceKey:string; sourceName:string; routeCodes:string[]; category:string;
  title:string; message:string; severity:string; occurredAt?:string|null; firstSeenAt?:string; lastSeenAt?:string;
};
