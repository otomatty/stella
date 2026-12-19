// 問13 型 Theme（"light"、"dark"、"system"）を定義して export し、resolveTheme(theme: Theme,
// osDark: boolean) を書く。"system" なら OS の設定（osDark が true なら "dark"）に従う。
// 戻り値は "light" | "dark"
//     例: resolveTheme("system", true) → "dark"
// 引数と戻り値に型注釈を付ける。
// type と | を使い、リテラル型のユニオンを定義する。
//
// 追加する関数も同じファイルから export します。
// themeText(text: string, osDark: boolean): "ライト" | "ダーク" | "設定エラー"
// 前後の空白を除いて小文字にし、light、dark、
// system のどれかなら resolveTheme で判定して日本語で表示します。ほかは設定エラーです。
// 例　themeText(" System ",true) → "ダーク"
//
// 復習　問2、問10、問12、01章Q07問14、03章Q01問17
// ここに型 Theme と関数 resolveTheme を書く
