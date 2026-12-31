// 問19 ステータスの配列から、{ todo, doing, done } それぞれの数を数える
//
// 関数を2つ作り、どちらも同じファイルから `export` します。
//
// ## 1. `countByStatus`
//
// ステータスごとの件数をオブジェクトにして返します。
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
// - 定義済みの `Status` 型を使う
//
// **例**
//
// ```ts
// countByStatus(["todo", "done", "done"])
// → { todo: 1, doing: 0, done: 2 }
// ```
//
// ## 2. `progress`
//
// 成功した項目のうち完了したものの割合と、失敗のメッセージを返します。
//
// （図は Web の問題ページにあります）
//
// ```ts
// progress(
//   items: readonly (
//     { ok: true; value: Status } | { ok: false; error: string }
//   )[],
// ): {
//   completed: number;
//   errors: string[];
// }
// ```
//
// | 項目 | 集計する内容 |
// | --- | --- |
// | 成功（`ok` が `true`） | `value` のステータスを、`countByStatus` に渡す配列に入れる |
// | 失敗（`ok` が `false`） | `error` のメッセージを、入力順に `errors` に入れる |
//
// - `completed` は、完了（`"done"`）の件数が成功全体に占める割合を、百分率にして四捨五入した整数です。
// - 成功が1件もなければ、`completed` は `0` です。
//
// **例**
//
// ```ts
// progress([
//   { ok: true, value: "done" },
//   { ok: false, error: "e" },
//   { ok: true, value: "doing" },
//   { ok: true, value: "done" },
// ])
// → { completed: 67, errors: ["e"] }
// ```
//
// 復習 問13、問15、問16、03章Q03問13、03章Q04問16、03章Q05問11

export const STATUSES = ["todo", "doing", "done"] as const;

export type Status = (typeof STATUSES)[number];

export function countByStatus() {}
