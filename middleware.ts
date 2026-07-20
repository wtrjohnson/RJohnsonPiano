import { NextResponse, type NextRequest } from "next/server";

const adminCookie = "rj_admin_session";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoginRoute = pathname === "/admin/login" || pathname === "/admin/login/verify";
  const isAdminApi = pathname.startsWith("/api/admin");

  if (!pathname.startsWith("/admin") || isLoginRoute || isAdminApi) {
    return NextResponse.next();
  }

  if (!request.cookies.get(adminCookie)?.value) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"]
};
