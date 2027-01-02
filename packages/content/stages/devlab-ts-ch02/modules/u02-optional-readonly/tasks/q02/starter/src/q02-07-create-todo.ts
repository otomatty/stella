// 問7 id と title から、ToDo { id, title, done } を作る
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// createTodo
//   引数: id（number）※ ToDo の番号
//   引数: title（string）
//   戻り値: { readonly id: number; title: string; done: boolean }
//     id → 引数の id（0も使える）。読み取り専用
//     title → 引数の title
//     done → false
//   例: createTodo(1, "買い物") → { id: 1, title: "買い物", done: false }
//   例: createTodo(0, "読む") → { id: 0, title: "読む", done: false }
//
// 復習 問1、02章Q01問5

export function createTodo() {}
