// 問8 ToDo { id, title, done } の done を true にした、新しい ToDo を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// completeTodo
//   引数: todo（{ readonly id: number; title: string; done: boolean }）
//   戻り値: { readonly id: number; title: string; done: boolean }
//     id → 元の id。読み取り専用
//     title → 元の title
//     done → true
//   条件:
//     - 元の ToDo を変えない
//     - done がすでに true でも新しい ToDo を返す
//   例:
//     todo: { id: 1, title: "買い物", done: false }
//     結果: { id: 1, title: "買い物", done: true }
//   例: completeTodo({ id: 2, title: "済", done: true }) → { id: 2, title: "済", done: true }
//   （図は Web の問題ページにあります）
//
// 復習 問7、02章Q01問5

export function completeTodo() {}
