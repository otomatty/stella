// 問8 文字列を年齢に変換する
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// parseAge
//   引数: text（string）
//   戻り値: Result
//     空文字か空白だけ → 失敗
//     0〜150（両端を含む）の整数に変換できない → 失敗
//     それ以外 → 変換した整数を value に入れた成功
//   条件: 失敗の error は "年齢ではありません: " に元の text をつなぐ
//   例: parseAge(" ") → { ok: false, error: "年齢ではありません:  " }
//   例: parseAge("150") → { ok: true, value: 150 }
//
// 復習 問2、問7、03章Q01問15

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function parseAge() {}
