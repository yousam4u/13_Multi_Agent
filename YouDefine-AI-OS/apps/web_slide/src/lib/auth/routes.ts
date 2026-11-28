export function isPublicPath(pathname: string) {
  if (pathname === "/login" || pathname === "/join") return true;
  if (pathname === "/live" || pathname.startsWith("/live/")) return true;
  if (pathname === "/api/auth/login") return true;
  if (pathname.startsWith("/api/live/")) return true;
  return false;
}
