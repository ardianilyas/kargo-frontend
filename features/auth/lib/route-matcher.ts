import { PROTECTED_ROUTES } from "../constants/auth-route.constant";
import { GUEST_ONLY_ROUTES } from "../constants/auth-route.constant";

function matchesRoute(pathname: string, routes: readonly string[]) {
  return routes.some(
    (route) =>
      pathname === route || pathname.startsWith(`${route}/`),
  );
}

export function isProtectedRoute(pathname: string) {
  return matchesRoute(pathname, PROTECTED_ROUTES);
}

export function isGuestOnlyRoute(pathname: string) {
  return matchesRoute(pathname, GUEST_ONLY_ROUTES);
}
