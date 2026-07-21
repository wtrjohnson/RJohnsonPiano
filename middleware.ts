import { NextResponse, type NextRequest } from "next/server";

const adminCookie = "rj_admin_session";
const maintenanceMode = process.env.MAINTENANCE_MODE === "true";

function isPublicAsset(pathname: string) {
  return (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon") ||
    pathname.startsWith("/RJLogo.png") ||
    pathname.match(/\.(?:avif|css|gif|ico|jpg|jpeg|js|map|png|svg|webp|woff2?)$/)
  );
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isLoginRoute = pathname === "/admin/login" || pathname === "/admin/login/verify";
  const isAdminApi = pathname.startsWith("/api/admin");
  const isAdminRoute = pathname.startsWith("/admin");

  if (maintenanceMode && !isAdminRoute && !isAdminApi && pathname !== "/maintenance" && !isPublicAsset(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/maintenance";
    url.search = "";
    return NextResponse.redirect(url);
  }

  if (!isAdminRoute || isLoginRoute || isAdminApi) {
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
  matcher: ["/((?!_next/static|_next/image).*)"]
};
