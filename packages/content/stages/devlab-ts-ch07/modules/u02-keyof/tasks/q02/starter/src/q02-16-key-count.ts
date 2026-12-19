// 問16 オブジェクトのキーの数を返す。引数の型は object
//     例: keyCount({ a: 1, b: 2 }) → 2
// 引数と戻り値に型注釈を付けます。
// keyCount は Object.keys が返すキーを数えます。続けて型 User = { id: number; name: string;
// email: string; age: number } を export してください。
//
// 追加する関数も同じファイルから export します。
// inspectKeys(user: User, requested: readonly (keyof User)[]): { count: number; missing: (keyof User)[] }
// 指定された項目だけを数え、指定が重複しても1度だけ数えます。missing には指定がなかったキーを id、name、
// email、age の順に入れます。count は keyCount(user) と missing から計算します。
// 例　inspectKeys({id:7,name:"空",age:0,email:"a"},["email","id","email"]) → {count:2,missing:["name","age"]}
// この問で渡す user は User 型の4項目だけを持つオブジェクトです。
//
// 復習　問3、問12、問14、05章Q07問4、07章Q01問17

export function keyCount() {}
