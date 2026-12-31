// 問19 成功した値を合計し、失敗があれば最初の失敗を伝える
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// 1. combineAll
//   引数: results（readonly Result[]）
//   戻り値: Result
//     ok が false の要素がある → 入力順で最初の失敗
//     すべて成功 → value の合計を入れた成功（負の値も足す）
//     results が空 → { ok: true, value: 0 }
//   例: combineAll([{ ok: true, value: -1 }, { ok: true, value: 1 }]) → { ok: true, value: 0 }
//
// 2. settle
//   引数: groups（readonly (readonly Result[])[]）
//   戻り値: Result
//     失敗した組がある → 最初の失敗の error を "第2組 不足" の形にした失敗
//     すべての組が成功 → 各組の合計を足した成功
//     組がない → { ok: true, value: 0 }
//   条件:
//     - 各組の結果は combineAll で求める
//     - 空の組も合計 0 の組として扱い、組の番号は1から数える
//   例: settle([[], [{ ok: false, error: "不足" }]]) → { ok: false, error: "第2組 不足" }
//   （図は Web の問題ページにあります）
//
// 復習 問10、問12、問13、02章Q04問1、03章Q04問16

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function combineAll() {}
