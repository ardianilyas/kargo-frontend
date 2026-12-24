export function isActiveRoute(pathname: string, url: string) {
  return pathname === url || pathname.startsWith(`${url}/`)
}
