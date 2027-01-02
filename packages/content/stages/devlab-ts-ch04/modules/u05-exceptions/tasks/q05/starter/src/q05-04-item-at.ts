// 問4 指定した位置の要素を取り出す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// itemAt
//   引数: items（readonly string[]）
//   引数: index（number）※ 0から数えた位置
//   戻り値: string
//     その位置に要素がある → 要素をそのまま返す
//     その位置に要素がない → "範囲外です: <index>" の Error を投げる
//   条件: <index> には渡された index を入れる
//   補足: 例外は throw new Error("メッセージ") で投げる
//   例: itemAt([""], 0) → ""
//   例: itemAt([], 0) → Error "範囲外です: 0" を投げる
//
// 復習 問1、問3、02章Q04問3

export function itemAt() {}
