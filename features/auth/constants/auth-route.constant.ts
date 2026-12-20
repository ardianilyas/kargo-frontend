export const AUTH_ROUTES = {
  signIn: "/sign-in",
  signUp: "/sign-up",
  defaultRedirect: "/dashboard",
} as const;

export const PROTECTED_ROUTES = [
  "/dashboard",
  "/products",
  "/categories",
  "/suppliers",
  "/purchase-orders",
] as const;

export const GUEST_ONLY_ROUTES = [
  AUTH_ROUTES.signIn,
  AUTH_ROUTES.signUp,
] as const;
