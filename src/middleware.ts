import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const start = Date.now();
  const response = NextResponse.next();

  const duration = Date.now() - start;
  const log = {
    level: "info",
    msg: "HTTP request",
    method: request.method,
    url: request.nextUrl.pathname,
    duration,
    timestamp: new Date().toISOString(),
  };

  console.log(JSON.stringify(log));

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
