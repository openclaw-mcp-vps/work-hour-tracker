import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { ACCESS_COOKIE } from "@/lib/constants";

export function middleware(request: NextRequest) {
  const hasAccess = Boolean(request.cookies.get(ACCESS_COOKIE)?.value);

  if (!hasAccess) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.searchParams.set("locked", "1");
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/tracker/:path*", "/analytics/:path*"],
};
