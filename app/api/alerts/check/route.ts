import { NextResponse } from "next/server"

export const runtime = "nodejs"

// RETIRED: SCRAPGER alerts are switched off. This route no longer reads the
// alert config or sends any email/SMS. The previous implementation is in git
// history (commit a389d64 and earlier) if this is ever revived.
const retired = () =>
  NextResponse.json(
    { success: false, retired: true, message: "SCRAPGER alerts are retired. Nothing is sent." },
    { status: 410 }
  )

export async function POST() {
  return retired()
}

export async function GET() {
  return retired()
}
