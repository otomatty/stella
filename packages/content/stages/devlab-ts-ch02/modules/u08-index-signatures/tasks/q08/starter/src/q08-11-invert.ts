// 問11 キーと値を入れ替えたオブジェクトを返す
//     例: invert({ a: "x", b: "y" }) → { x: "a", y: "b" }
// 引数と戻り値には型注釈を付けます。
// キーが自由なオブジェクトの型は { [key: string]: string } の形で書きます。
// キーと値を順に見るには Object.entries を使います。
// 元のオブジェクトは変えず、新しいオブジェクトにまとめます。
// 表自身の項目だけを使います。toString や constructor、__proto__ も通常のキーと同じ扱いです。
// キーと値のペアから表を作るには Object.fromEntries が使えます。
// 元の値が重複するときは、Object.entries で後に現れたキーを残します。
//
// 復習　問2、問9、問10、02章Q06問2

export function invert() {}
