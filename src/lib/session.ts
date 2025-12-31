export function getSessionClient() {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("session");
  if (!raw) return null;
  return JSON.parse(raw);
}
