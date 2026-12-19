// 問8 定数 ENTRY を ["key", 1] として宣言する。型は readonly ["key", 1]
// 定数の宣言に as const を付ける。

export const ENTRY = ["key", 1] as const;

export function recordOf(count: number | undefined): { key: number } {
  const [key, value] = ENTRY;
  return { [key]: count ?? value };
}
