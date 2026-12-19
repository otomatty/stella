export function examLabel(name: string, first: number, second: number) {
  if (name === "" || first < 0 || second < 0 || first > 100 || second > 100) {
    return undefined;
  }
  const average = Math.round((first + second) / 2);
  const label = average >= 60 ? "合格" : "不合格";
  return `${name}（${average}点・${label}）`;
}
