// 問2 name と age から Named & Aged を作る
//     例: makePerson("山田", 30) → { name: "山田", age: 30 }
// 引数と戻り値に型注釈を付ける。
// 戻り値の型には Named & Aged と書く。
// makePerson は function で宣言し、指定された引数または戻り値に & を使ってください。
//
// 復習 問1、02章Q01問5

export type Named = { name: string };

export type Aged = { age: number };

export function makePerson() {}
