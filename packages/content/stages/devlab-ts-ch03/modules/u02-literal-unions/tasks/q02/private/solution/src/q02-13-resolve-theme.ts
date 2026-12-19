// 問13 型 Theme（"light"、"dark"、"system"）を定義して export し、resolveTheme(theme: Theme, osDark: boolean) を書く。"system" なら OS の設定（osDark が true なら "dark"）に従う。戻り値は "light" | "dark"
//     例: resolveTheme("system", true) → "dark"
// 引数と戻り値に型注釈を付ける。
// type と | を使い、リテラル型のユニオンを定義する。

export type Theme = "light" | "dark" | "system";

export function resolveTheme(theme: Theme, osDark: boolean): "light" | "dark" {
  if (theme === "system") {
    return osDark ? "dark" : "light";
  }
  return theme;
}

export function themeText(text: string, osDark: boolean): "ライト" | "ダーク" | "設定エラー" {
  const value = text.trim().toLowerCase();
  if (value !== "light" && value !== "dark" && value !== "system") {
    return "設定エラー";
  }
  return resolveTheme(value, osDark) === "dark" ? "ダーク" : "ライト";
}
