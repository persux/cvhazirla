import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/lib/auth";

const ROOT_DOMAIN = process.env.NEXT_PUBLIC_ROOT_DOMAIN ?? "cvhazirla.app";

export async function middleware(request: NextRequest) {
  const { pathname, hostname } = request.nextUrl;

  // ── Wildcard subdomain routing ──────────────────────────────────────────
  // In production: *.cvhazirla.app → /portfolio/[subdomain]
  // Localhost: subdomain.localhost:3000 → same
  const isLocalhost = hostname.includes("localhost");
  const isMainDomain =
    hostname === ROOT_DOMAIN ||
    hostname === `www.${ROOT_DOMAIN}` ||
    isLocalhost && !hostname.includes(".");

  if (!isMainDomain) {
    const subdomain = isLocalhost
      ? hostname.split(".")[0]
      : hostname.replace(`.${ROOT_DOMAIN}`, "");

    if (subdomain && subdomain !== "www") {
      const url = request.nextUrl.clone();
      url.pathname = `/portfolio/${subdomain}${pathname}`;
      return NextResponse.rewrite(url);
    }
  }

  // ── Auth protection ─────────────────────────────────────────────────────
  const session = await auth();

  // Admin routes: require ADMIN role
  if (pathname.startsWith("/admin")) {
    if (!session?.user) {
      return NextResponse.redirect(new URL("/giris", request.url));
    }
    if ((session.user as { role?: string }).role !== "ADMIN") {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
  }

  // App routes: require auth
  if (pathname.startsWith("/dashboard") || pathname.startsWith("/onboarding")) {
    if (!session?.user) {
      const loginUrl = new URL("/giris", request.url);
      loginUrl.searchParams.set("callbackUrl", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Redirect logged-in users away from auth pages
  if ((pathname === "/giris" || pathname === "/kayit") && session?.user) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};
