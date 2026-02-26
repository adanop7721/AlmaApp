import type { Lead } from "@/store/leadsSlice";
import { LeadStatus } from "@/store/leadsSlice";

export async function loginRequest(username: string, password: string) {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return res;
}

export async function logoutRequest() {
  await fetch("/api/auth/logout", { method: "POST" });
}

export async function submitLead(
  payload: Omit<Lead, "id" | "status" | "createdAt">
) {
  const lead: Lead = {
    ...payload,
    id: Math.random().toString(36).substring(2, 11),
    status: LeadStatus.PENDING,
    createdAt: new Date().toISOString(),
  };

  const res = await fetch("/api/leads", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(lead),
  });

  if (!res.ok) throw new Error(`Failed to submit lead: ${res.statusText}`);
  return (await res.json()) as Lead;
}

export async function markReachedOut(id: string) {
  const res = await fetch(`/api/leads/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: LeadStatus.REACHED_OUT }),
  });

  if (!res.ok) throw new Error(`Failed to update lead: ${res.statusText}`);
  return (await res.json()) as Lead;
}
