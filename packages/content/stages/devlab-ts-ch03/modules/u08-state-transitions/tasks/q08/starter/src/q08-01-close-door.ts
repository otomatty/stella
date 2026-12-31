// 問1 開いているドアを閉める
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Door 型は定義済み（state でドアの状態を見分ける）。
//
// closeDoor
//   引数: door（Door）
//   戻り値: Door
//     state が "open" → { state: "closed" }
//     それ以外 → 引数の door をそのまま（同じオブジェクト）返す
//   条件: door は変更せず、状態が変わるときは新しいオブジェクトを返す
//   例: closeDoor({ state: "open" }) → { state: "closed" }
//   （図は Web の問題ページにあります）

export type Door = { state: "open" } | { state: "closed" } | { state: "locked"; key: string };

export function closeDoor() {}
