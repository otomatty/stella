// 問6 定数 THEME を { primary: "#0066ff", radius: 4 } として宣言する
// 定数の宣言に as const を付ける。

export const THEME = { primary: "#0066ff", radius: 4 } as const;

export function themeStyle(options: { radius?: number }): string {
  return `${THEME.primary} / ${options.radius ?? THEME.radius}px`;
}
