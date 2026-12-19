export function readMode(text: string, night: boolean): "light" | "dark" | "invalid" {
  const s = text.trim().toLowerCase();
  if (s === "auto") {
    return night ? "dark" : "light";
  }
  if (s === "light" || s === "dark") {
    return s;
  }
  return "invalid";
}
