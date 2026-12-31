// 問5 ドアの状態を表示用の文字列にする
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Door 型は定義済み（state でドアの状態を見分ける）。
//
// doorText
//   引数: door（Door）
//   戻り値: string
//     state が "open" → "開いている"
//     state が "closed" → "閉まっている"
//     state が "locked" → "鍵がかかっている"
//   例: doorText({ state: "locked", key: "A" }) → "鍵がかかっている"
//
// 復習 問3、問4、03章Q04問9

export type Door = { state: "open" } | { state: "closed" } | { state: "locked"; key: string };

export function doorText() {}
