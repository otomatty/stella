// 問11 年上の方の名前を返す。同じ年齢なら a の名前
//     例: olderName(ミケ, ポチ) → "ポチ"
// 引数と戻り値には型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// senior(a: { name: string; age: number }, b: { name: string; age: number }): { name: string; gap: number }
// 両者に共通の name と age だけを要求します。olderName で選んだ名前と年齢差の絶対値を返します。
// 同い年なら先に渡した方です。
// 例　senior({name:"空",age:2},{name:"月",age:5}) → {name:"月",gap:3}
//
// 復習　問3、問4、問10、01章Q04問4、02章Q01問2

export type Cat = { name: string; age: number; meow: string };

export type Dog = { name: string; age: number; breed: string };

export function olderName() {}
