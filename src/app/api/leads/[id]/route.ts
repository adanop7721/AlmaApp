import { NextRequest, NextResponse } from "next/server";
import { LeadStatus } from "@/store/leadsSlice";
import db from "@/lib/mockDb";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();

  if (body.status !== LeadStatus.REACHED_OUT) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const lead = db.find((l) => l.id === id);

  if (lead) {
    lead.status = LeadStatus.REACHED_OUT;
    return NextResponse.json(lead);
  }

  // Lead not in server memory (e.g. after page refresh) — acknowledge the update.
  // Client Redux store is the source of truth for UI state.
  return NextResponse.json({ id, status: LeadStatus.REACHED_OUT });
}
