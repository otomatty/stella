// 問5 定数 LEVELS を [1, 2, 3] として宣言する
// 定数の宣言に as const を付ける。

export const LEVELS = [1, 2, 3] as const;

export function isLevel(value: number): boolean {
  return LEVELS.some((level) => level === value);
}
