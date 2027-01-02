// 問8 金額を桁区切りにして通貨の単位を付ける
// 次の関数を function で書く。引数と戻り値に型注釈を付ける。
//
// priceLabel
//   引数: price（number）
//   引数: unit?（string）※ 通貨の単位。省略すると "円"
//   戻り値: string
//     price を3桁ごとにカンマで区切り、unit を付けた "1,200円" の形
//   条件: 省略は ?? か === undefined で調べ、unit が空文字ならそのまま使う
//   例: priceLabel(1200, "ドル") → "1,200ドル"
//   例: priceLabel(0, "") → "0"
//
// 復習 問1、問2、05章Q01問12

export function priceLabel() {}
