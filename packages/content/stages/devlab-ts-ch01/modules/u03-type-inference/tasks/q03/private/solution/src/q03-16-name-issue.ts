export function nameIssue(text: string, max: number) {
  if (text === "") {
    return "未入力";
  }
  return text.length > max ? "長すぎ" : undefined;
}
