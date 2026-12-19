// 問12 keys に含まれるキーだけを取り出した、新しいオブジェクトを返す。record にないキーは無視する
//     例: pickKeys({ a: 1, b: 2, c: 3 }, ["a", "c", "z"]) → { a: 1, c: 3 }
// 引数と戻り値には型注釈を付けます。
// キーが自由なオブジェクトの型は { [key: string]: number } の形で書きます。
// キーから取り出した値が undefined かどうかを確かめます。
// 表自身の項目だけを使います。toString や constructor、__proto__ も通常のキーと同じ扱いです。
// キーと値のペアから表を作るには Object.fromEntries が使えます。
//
// 復習　問1、問2、問9、02章Q04問9

export function pickKeys() {}
