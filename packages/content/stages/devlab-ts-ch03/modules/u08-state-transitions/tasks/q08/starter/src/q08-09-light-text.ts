// 問9 照明の状態と明るさを表示用の文字列にする
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Light 型は定義済み（state で点灯と消灯を見分ける）。
//
// lightText
//   引数: light（Light）
//   戻り値: string
//     state が "off" → "消灯"
//     state が "on" → "点灯（80%）" の形（80 の位置に brightness を入れる）
//   例: lightText({ state: "on", brightness: 0 }) → "点灯（0%）"
//
// 復習 問6、問8、03章Q04問9

export type Light = { state: "off" } | { state: "on"; brightness: number };

export function lightText() {}
