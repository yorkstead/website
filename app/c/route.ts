import { NextResponse } from "next/server";

// The printed QR code points here, not at /card, so the destination can change
// after cards are printed. A temporary redirect keeps phones from caching it.
export function GET(request: Request) {
  const response = NextResponse.redirect(new URL("/card", request.url), 307);
  response.headers.set("Cache-Control", "no-store");
  return response;
}
