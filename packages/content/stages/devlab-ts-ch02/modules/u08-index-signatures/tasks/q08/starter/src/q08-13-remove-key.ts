// 問13 key を除いた、新しいオブジェクトを返す（元は変えない）
//     例: removeKey({ a: 1, b: 2 }, "a") → { b: 2 }
// 引数と戻り値には型注釈を付けます。
// キーが自由なオブジェクトの型は { [key: string]: number } の形で書きます。
// キーと値を順に見るには Object.entries を使います。
// 表自身の項目だけを使います。toString や constructor、__proto__ も通常のキーと同じ扱いです。
// キーと値のペアから表を作るには Object.fromEntries が使えます。
//
// 復習　問3、問9、問12、02章Q05問13

export function removeKey() {}
