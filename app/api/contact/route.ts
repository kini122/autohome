import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)
  if (!body?.name || !body?.email || !body?.message) {
    return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 })
  }
  // In production, forward to CRM/email service here.
  console.log("[v0] Contact submission:", body)
  return NextResponse.json({ ok: true })
}
