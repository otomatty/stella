// 問題
// 戻り値の型を value is User のように書くと、true を返したとき、
// 呼び出し側で value が User に絞り込まれる（型ガード関数）。
// asserts value is User と書くと、例外を投げずに戻ったとき、value が User に絞り込まれる（アサーション関数）。
// 型 User は定義済みです。
//
// 1. isString(value)
//    文字列なら true。戻り値の型は value is string
//
// 2. isUser(value)
//    null でないオブジェクトで、name が文字列、age が数値なら true。戻り値の型は value is User
//
// 3. isUserArray(value)
//    配列で、すべての要素が isUser を満たせば true。戻り値の型は value is User[]
//
// 4. assertIsUser(value)
//    User でなければ "User ではありません" の Error を投げる。戻り値の型は asserts value is User
//
// 5. parseUsers(json)
//    JSON の文字列を読み、User の配列なら返す。そうでなければ "User の配列ではありません" の Error を投げる。
//    JSON.parse の結果は any なので、いったん unknown の変数に入れてから isUserArray で確かめる
//
// 追加する関数も同じファイルから export します。
// importGroups(rejected: number[], accept: (user: User) => boolean, ...jsons: string[]): User[]
// 各行を parseUsers で読みます。失敗した行だけ元の位置（0始まり）を rejected に追加して次の行へ進みます。
// 成功行は accept が true の人だけを元の順で集めます。accept が投げた例外はそのまま伝えます。
// 例　importGroups([],u=>u.age>=18,`[{"name":"A","age":18},{"name":"B","age":17}]`) → [{name:"A",age:18}]
//
// 復習　問4、問16、問20、05章Q02問1、05章Q05問18、05章Q07問4、05章Q08問11

export type User = { name: string; age: number };

export function isString() {}

export function isUser() {}

export function isUserArray() {}

export function assertIsUser() {}

export function parseUsers() {}
