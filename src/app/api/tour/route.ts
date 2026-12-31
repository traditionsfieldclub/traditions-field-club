import { NextResponse } from "next/server";

function retired() {
  return NextResponse.json(
    {
      error: "Tours are no longer offered. Please book Member for a Day, ask a current member about visiting, or contact us.",
      redirect: "/member-for-a-day",
    },
    { status: 410, headers: { "Cache-Control": "no-store" } }
  );
}

export const POST = retired;
export const GET = retired;
