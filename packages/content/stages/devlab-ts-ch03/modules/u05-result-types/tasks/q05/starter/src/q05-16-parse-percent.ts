// 問16 割合を読み取り、割引後の価格を求める
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// 1. parsePercent
//   引数: text（string）
//   戻り値: Result
//     末尾が "%" でない → 失敗
//     "%" の前が空か空白だけ → 失敗
//     "%" の前を有限の数に変換できない → 失敗
//     それ以外 → 変換した数を value に入れた成功（小数もそのまま）
//   条件: 失敗の error は "割合ではありません: " に元の text をつなぐ
//   例: parsePercent("12.5%") → { ok: true, value: 12.5 }
//   例: parsePercent("%") → { ok: false, error: "割合ではありません: %" }
//
// 2. discounted
//   引数: price（number）※ 0以上の整数の価格
//   引数: text（string）※ 割引率の文字列
//   戻り値: Result
//     parsePercent が失敗 → その結果をそのまま返す
//     割合が 0 未満か 100 を超える → { ok: false, error: "範囲外" }
//     それ以外 → 割引後の価格を value に入れた成功
//   条件: 割引後の価格の1円未満を切り捨てる
//   補足: 割引後の価格は price × (100 - 割合) ÷ 100
//   例: discounted(101, "10%") → { ok: true, value: 90 }
//   例: discounted(100, "100%") → { ok: true, value: 0 }
//
// 復習 問8、問9、問15、03章Q01問15、03章Q04問16

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function parsePercent() {}
