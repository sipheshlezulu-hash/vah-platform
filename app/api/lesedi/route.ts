import { NextResponse } from 'next/server'

// The inherited service-role runtime lacks authenticated workspace resolution.
// Keep it unreachable on the public website until identity, membership and quotas are enforced.
export async function POST() {
  return NextResponse.json({ ok: false, error: 'Live Lesedi is not enabled. Use the local demo.' }, { status: 503 })
}
