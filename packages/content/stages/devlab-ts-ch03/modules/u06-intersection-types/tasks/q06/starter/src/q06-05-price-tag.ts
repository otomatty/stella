// 問5 「りんご 150円」を返す
//     例: priceTag({ name: "りんご", price: 150 }) → "りんご 150円"
// 引数と戻り値に型注釈を付ける。
// 引数の型には Named & Priced と書く。
// priceTag は function で宣言し、指定された引数または戻り値に & を使ってください。
//
// 復習 問1、問2、02章Q01問7

export type Named = { name: string };

export type Priced = { price: number };

export function priceTag() {}
