// 問17 型 TaskStatusを定義して export し、isFinished を書く
//
// 型を1つ、関数を2つ作り、すべて同じファイルから export します。
//
// ## 1. `TaskStatus`
//
// 作業の状態を表す型です。値は `"todo"`、`"doing"`、`"done"` のいずれかです。
//
// **条件**
//
// - `type` と `|` を使い、リテラル型のユニオンを定義する
//
// ## 2. `isFinished`
//
// 状態が `"done"` なら `true`、それ以外は `false` を返します。
//
// ```ts
// isFinished(status: TaskStatus): boolean
// ```
//
// **条件**
//
// - 引数と戻り値に型注釈を付ける
//
// **例**
//
// ```ts
// isFinished("done")
// → true
// ```
//
// ## 3. `completion`
//
// 取り消していない作業のうち、完了した作業が何パーセントかを返します。
//
// ```ts
// completion(tasks: readonly (TaskStatus | "cancelled")[]): number | "未登録"
// ```
//
// 1. 取り消した作業（`"cancelled"`）を除きます。
// 2. 作業が1件も残らなければ、`"未登録"` を返します。
// 3. 残った作業のうち、完了したものを `isFinished` で数えます。
// 4. 完了した件数を、残った作業の件数で割ります。
// 5. 百分率に直し、整数に四捨五入します。
//
// **例**
//
// ```ts
// completion(["doing", "done", "done"])
// → 67
// ```
//
// 復習 問7、問12、問16、02章Q04問14、03章Q01問10

// ここに型 TaskStatus と関数 isFinished を書く
