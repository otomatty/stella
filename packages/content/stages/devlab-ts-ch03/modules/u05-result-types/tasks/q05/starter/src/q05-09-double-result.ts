// 問9 成功した数値を2倍にする
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// doubleResult
//   引数: result（Result）
//   戻り値: Result
//     ok が true → value を2倍にした新しい成功（負の数も2倍にする）
//     ok が false → 引数の result をそのまま返す（error が空文字でも）
//   条件: 入力のオブジェクトを書き換えない
//   例: doubleResult({ ok: true, value: -3 }) → { ok: true, value: -6 }
//
// 復習 問1、問4、03章Q01問4

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function doubleResult() {}
