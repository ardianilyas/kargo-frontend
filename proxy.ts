import { NextRequest, NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";
import {
  isGuestOnlyRoute,
  isProtectedRoute,
} from "@/features/auth/lib/route-matcher";
import { AUTH_ROUTES } from "./features/auth/constants/auth-route.constant";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const sessionCookie = getSessionCookie(request);

  const isAuthenticated = !!sessionCookie;

  if (isProtectedRoute(pathname) && !isAuthenticated) {
    return NextResponse.redirect(
      new URL(AUTH_ROUTES.signIn, request.url),
    );
  }

  if (isGuestOnlyRoute(pathname) && isAuthenticated) {
    return NextResponse.redirect(
      new URL(AUTH_ROUTES.defaultRedirect, request.url),
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
