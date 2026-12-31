// 問20 初回と再試行の結果から合計を求め、下限を確かめる
// 関数を3つ書く。すべて export し、引数と戻り値に型注釈を付ける。
// Result 型は定義済み（ok で成功と失敗を見分ける）。
//
// 1. orElse
//   引数: first（Result）※ 初回の結果
//   引数: second（Result）※ 再試行の結果
//   戻り値: Result
//     first の ok が true → first
//     first の ok が false → second
//   例:
//     first: { ok: false, error: "初回" }
//     second: { ok: true, value: 2 }
//     結果: { ok: true, value: 2 }
//
// 2. recoverTotal
//   引数: attempts（readonly [Result, Result][]）※ [初回, 再試行] の組の配列
//   戻り値: Result
//     両方失敗した組がある → 最初に該当した組の再試行の失敗
//     すべての組で成功を選べた → 選んだ value の合計を入れた成功
//     attempts が空 → { ok: true, value: 0 }
//   条件: 各組で orElse を使い、初回の成功を優先する（値が 0 でも）
//   例:
//     attempts: [
//       [{ ok: true, value: 0 }, { ok: true, value: 99 }],
//       [{ ok: false, error: "失敗" }, { ok: true, value: 4 }],
//     ]
//     結果: { ok: true, value: 4 }
//   （図は Web の問題ページにあります）
//
// 3. checkTotal
//   引数: attempts（readonly [Result, Result][]）※ [初回, 再試行] の組の配列
//   引数: min（number）※ 合計の下限
//   戻り値: Result
//     recoverTotal が失敗 → その結果をそのまま返す
//     合計が min 未満 → 問17と同じく、min に "未満です" をつないだ error の失敗
//     合計が min 以上 → recoverTotal の成功を返す
//   例:
//     attempts: [[{ ok: false, error: "初回" }, { ok: true, value: 2 }]]
//     min: 3
//     結果: { ok: false, error: "3未満です" }
//   例: checkTotal([], 0) → { ok: true, value: 0 }
//
// 復習 問12、問17、問19、02章Q06問17、03章Q02問17、03章Q03問13、03章Q04問16

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function orElse() {}
