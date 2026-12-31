// 問2 文字列を整え、向きを表す値に変える
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Direction 型は定義済み。
//
// parseDirection
//   引数: text（string）
//   戻り値: Direction | undefined
//     整えた文字列が "up"、"down"、"left"、"right" のどれか → その値
//     それ以外（空文字も含む） → undefined
//   条件: 前後の空白を除いて小文字にする。途中の空白は残す
//   例: parseDirection(" UP ") → "up"
//   例: parseDirection("u p") → undefined
//
// 復習 問1、01章Q05問9

export type Direction = "up" | "down" | "left" | "right";

export function parseDirection() {}
