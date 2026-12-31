// 問4 同じ鍵でドアの鍵を開ける
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Door 型は定義済み（state でドアの状態を見分ける）。
//
// unlockDoor
//   引数: door（Door）
//   引数: key（string）
//   戻り値: Door
//     state が "locked" で鍵が一致する → { state: "closed" }
//     それ以外 → door をそのまま返す
//   条件:
//     - 鍵は大文字と小文字を区別する
//     - door は変更せず、状態が変わるときは新しいオブジェクトを返す
//   例: unlockDoor({ state: "locked", key: "a" }, "A") → { state: "locked", key: "a" }
//   （図は Web の問題ページにあります）
//
// 復習 問2、問3、03章Q04問8

export type Door = { state: "open" } | { state: "closed" } | { state: "locked"; key: string };

export function unlockDoor() {}
