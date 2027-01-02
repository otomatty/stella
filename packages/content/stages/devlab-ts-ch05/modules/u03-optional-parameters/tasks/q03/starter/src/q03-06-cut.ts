// 問6 長い文字列を切って末尾に「…」を付ける
// 次の関数を function で書く。引数と戻り値に型注釈を付ける。
//
// cut
//   引数: text（string）
//   引数: max?（number）※ 残す文字数。省略すると 10
//   戻り値: string
//     max 文字を超える → 先頭の max 文字に "…" を付けた文字列
//     それ以外 → text をそのまま
//   条件: 省略は ?? か === undefined で調べ、max に 0 を渡したら残す文字数は 0 にする
//   例: cut("TypeScript入門講座", 6) → "TypeSc…"
//   例: cut("abc", 0) → "…"
//
// 復習 問2、問4、05章Q01問14

export function cut() {}
