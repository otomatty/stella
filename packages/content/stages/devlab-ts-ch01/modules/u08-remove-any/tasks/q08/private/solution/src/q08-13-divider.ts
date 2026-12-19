export function divider(text: string, times: number): string {
  const s = text.trim();
  if (s === "" || times < 1 || times > 5) {
    throw new Error("表示できません");
  }
  return s.repeat(times);
}
