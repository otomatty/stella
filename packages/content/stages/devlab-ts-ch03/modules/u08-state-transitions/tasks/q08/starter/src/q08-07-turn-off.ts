// 問7 点いている照明を消す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Light 型は定義済み（state で点灯と消灯を見分ける）。
//
// turnOff
//   引数: light（Light）
//   戻り値: Light
//     state が "on" → { state: "off" }
//     state が "off" → 引数の light をそのまま（同じオブジェクト）返す
//   条件: light は変更せず、状態が変わるときは新しいオブジェクトを返す
//   例: turnOff({ state: "on", brightness: 0 }) → { state: "off" }
//
// 復習 問1、問6、03章Q04問5

export type Light = { state: "off" } | { state: "on"; brightness: number };

export function turnOff() {}
