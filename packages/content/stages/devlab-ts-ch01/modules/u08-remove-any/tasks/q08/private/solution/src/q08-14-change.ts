export function change(previous: number, a: number, b: number): "上" | "同" | "下" {
  const now = Math.round((a + b) / 2);
  if (now === previous) {
    return "同";
  }
  return now > previous ? "上" : "下";
}
