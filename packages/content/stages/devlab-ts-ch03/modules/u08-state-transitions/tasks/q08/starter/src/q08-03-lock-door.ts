// 問3 閉まっているドアに鍵をかける
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Door 型は定義済み（state でドアの状態を見分ける）。
//
// lockDoor
//   引数: door（Door）
//   引数: key（string）
//   戻り値: Door
//     state が "closed" → state が "locked" で、渡された key を持つドア
//     それ以外 → 引数の door をそのまま（同じオブジェクト）返す
//   条件: door は変更せず、状態が変わるときは新しいオブジェクトを返す
//   例: lockDoor({ state: "closed" }, "A") → { state: "locked", key: "A" }
//
// 復習 問1、問2、03章Q04問5

export type Door = { state: "open" } | { state: "closed" } | { state: "locked"; key: string };

export function lockDoor() {}
