import { NextResponse, type NextRequest } from "next/server";

// Only the new landing page and its signup endpoint are open.
// The previous show pages stay offline until they are ready.
export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path === "/" || path === "/coming-soon" || path === "/api/notify" || path.startsWith("/_next/") || path === "/favicon.ico" || path === "/brand/work-wife-thumbnail.png" || path === "/brand/apple-touch-icon.png") {
    return NextResponse.next();
  }
  return new NextResponse("Not Found", { status: 404, headers: { "X-Robots-Tag": "noindex, nofollow" } });
}
