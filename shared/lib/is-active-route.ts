export function isActiveRoute(pathname: string, url: string) {
  if (url === "/dashboard") {
    return pathname === url;
  }
  
  return pathname === url || pathname.startsWith(`${url}/`)
}
