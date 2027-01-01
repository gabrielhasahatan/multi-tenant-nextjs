import { NextRequest, NextResponse } from "next/server";
import { getSubDomain } from "./lib/getSubDomain";

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  const sub = getSubDomain(req)

  if (sub && sub !== 'www') {
    const url = req.nextUrl.clone()
    url.pathname = `/s/${sub}${url.pathname}`
    return NextResponse.rewrite(url)
  }

  if (pathname === '/s' || pathname.startsWith('/s/')) {
    return NextResponse.rewrite(new URL('/404', req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|woff2|txt|xml|json)$).*)"]
};
