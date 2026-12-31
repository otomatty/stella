// 問6 消えている照明を点ける
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Light 型は定義済み（state で点灯と消灯を見分ける）。
//
// turnOn
//   引数: light（Light）
//   戻り値: Light
//     state が "off" → { state: "on", brightness: 100 }
//     state が "on" → 引数の light をそのまま（同じオブジェクト）返す
//   条件: light は変更せず、状態が変わるときは新しいオブジェクトを返す
//   例: turnOn({ state: "off" }) → { state: "on", brightness: 100 }
//
// 復習 問2、問3、03章Q04問5

export type Light = { state: "off" } | { state: "on"; brightness: number };

export function turnOn() {}
