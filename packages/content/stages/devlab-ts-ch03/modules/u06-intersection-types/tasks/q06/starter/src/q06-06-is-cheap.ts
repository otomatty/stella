// 問6 price が limit 以下なら true
//     例: isCheap({ name: "りんご", price: 150 }, 200) → true
// 引数と戻り値に型注釈を付ける。
// 引数の型には Named & Priced と書く。
// isCheap は function で宣言し、指定された引数または戻り値に & を使ってください。
//
// 復習 問1、問5、03章Q01問14

export type Named = { name: string };

export type Priced = { price: number };

export function isCheap() {}
