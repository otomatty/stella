// 問9 照明の状態を「消灯」か「点灯（80%）」で返す
//     例: lightText({ state: "on", brightness: 80 }) → "点灯（80%）"
// 引数と戻り値に型注釈を付ける。
// 定義済みの Light 型を使い、state で状態を見分ける。
//
// 復習　問6、問8、03章Q04問9

export type Light = { state: "off" } | { state: "on"; brightness: number };

export function lightText() {}
