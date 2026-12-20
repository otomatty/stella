// 問6 key の値を1増やした、新しいオブジェクトを返す。key がなければ 1 にする
//     例: increment({ a: 1 }, "a") → { a: 2 }
// 引数と戻り値には型注釈を付けます。
// キーが自由なオブジェクトの型は { [key: string]: number } の形で書きます。
// その表に登録されたキーだけを集計の対象にします。
// 表自身の項目だけを使います。toString や constructor、__proto__ も通常のキーと同じ扱いです。
// Object.hasOwn(表, キー) で登録を確認できます。
//
// 復習 問1、問3、02章Q03問4

export function increment() {}
