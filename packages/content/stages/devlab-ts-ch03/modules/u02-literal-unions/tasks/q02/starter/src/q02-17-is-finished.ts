// 問17 型 TaskStatus（"todo"、"doing"、"done"）を定義して export し、
// isFinished(status: TaskStatus) を書く。done なら true
//     例: isFinished("done") → true
// 引数と戻り値に型注釈を付ける。
// type と | を使い、リテラル型のユニオンを定義する。
//
// 追加する関数も同じファイルから export します。
// completion(tasks: readonly (TaskStatus | "cancelled")[]): number | "未登録"
// 取り消した "cancelled" を分母と分子の両方から除き、isFinished で完了を数え、
// 全体に占める割合を百分率にして整数に四捨五入します。取り消しを除いて空なら「未登録」です。
// 例 completion(["doing","done","done"]) → 67
//
// 復習 問7、問12、問16、02章Q04問14、03章Q01問10
// ここに型 TaskStatus と関数 isFinished を書く
