// 問9 値の前にゼロを足して表示の幅をそろえる
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// padValue
//   引数: value（string | number）
//   引数: width（number）※ 表示したい文字数
//   戻り値: string
//     文字列にした value が width より短い → 先頭に "0" を足して width 文字にする
//     width 文字以上 → 切り詰めず、そのまま返す
//   条件: value の型にユニオン型を直接書く
//   例: padValue(0, 3) → "000"
//   例: padValue("007", 2) → "007"
//
// 復習 問1、問2、01章Q05問8

export function padValue() {}
