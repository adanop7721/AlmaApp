import { NextRequest, NextResponse } from "next/server";
import { Lead } from "@/store/leadsSlice";
import db from "@/lib/mockDb";

export async function GET() {
  return NextResponse.json(db);
}

export async function POST(req: NextRequest) {
  const lead: Lead = await req.json();
  db.unshift(lead);
  return NextResponse.json(lead, { status: 201 });
}
