// 問13 いちばん年上の人の name を返す。同じ年齢なら先に出てきた人。空の配列なら Error を投げる
//     例: oldestName([山田 30, 佐藤 45]) → "佐藤"
// 引数と戻り値に型注釈を付ける。
// 引数の型には readonly (Named & Aged)[] と書く。
// oldestName は function で宣言し、指定された引数または戻り値に & を使ってください。
//
// 復習 問1、問11、問12、02章Q07問18

export type Named = { name: string };

export type Aged = { age: number };

export function oldestName() {}
