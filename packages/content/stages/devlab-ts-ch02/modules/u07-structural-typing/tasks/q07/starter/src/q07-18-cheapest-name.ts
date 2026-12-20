// 問18 いちばん安いものの name を返す。同じ価格なら先に出てきた方。空の配列なら Error を投げる
//     例: cheapestName([相談, りんご]) → "りんご"
// 引数と戻り値には型注釈を付けます。
//
// 復習 問9、問12、問17、02章Q04問13、02章Q06問14

export type Product = { name: string; price: number; stock: number };

export type Service = { name: string; price: number; hours: number };

export function cheapestName() {}
