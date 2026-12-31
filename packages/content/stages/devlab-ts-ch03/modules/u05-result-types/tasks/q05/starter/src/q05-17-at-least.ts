// 問17 成功の値が下限を満たすか確かめ、最初の失敗を探す
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// 1. atLeast
//   引数: result（Result）
//   引数: min（number）※ 下限
//   戻り値: Result
//     ok が true で value が min 未満 → min に "未満です" をつないだ error の失敗
//     それ以外 → 引数の result をそのまま返す（value が min と同じ場合も）
//   例: atLeast({ ok: true, value: 3 }, 5) → { ok: false, error: "5未満です" }
//
// 2. firstBelow
//   引数: items（readonly Result[]）
//   引数: min（number）※ 下限
//   戻り値: string | undefined
//     失敗がある → 最初の失敗の error（元からの失敗も含む）
//     失敗がない（空の配列も含む） → undefined
//   条件: 入力順に atLeast で確かめる
//   例:
//     items: [{ ok: true, value: 5 }, { ok: true, value: 4 }, { ok: false, error: "x" }]
//     min: 5
//     結果: "5未満です"
//
// 復習 問10、問12、問15、03章Q01問14、03章Q04問16

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function atLeast() {}
