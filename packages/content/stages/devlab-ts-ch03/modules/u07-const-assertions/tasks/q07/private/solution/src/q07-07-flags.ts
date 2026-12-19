// 問7 定数 FLAGS を { beta: true, debug: false } として宣言する
// 定数の宣言に as const を付ける。

export const FLAGS = { beta: true, debug: false } as const;

export function enabled(key: "beta" | "debug", override: boolean | undefined): boolean {
  return override ?? FLAGS[key];
}
