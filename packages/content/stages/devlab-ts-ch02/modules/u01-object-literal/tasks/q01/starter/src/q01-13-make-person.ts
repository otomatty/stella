// 問13 firstName と lastName から、人のオブジェクト { firstName, lastName } を作る
//     例: makePerson("太郎", "山田") → { firstName: "太郎", lastName: "山田" }
// 引数と戻り値には型注釈を付けます。
// オブジェクトの型は { name: string; age: number } のように書きます。型に type で名前を付けてもかまいません。
//
// 追加する関数も同じファイルから export します。
// registerPerson(first: string, last: string): { firstName: string; lastName: string }
// 姓・名の両方から前後の空白を取り除き、片方でも空なら Error、そうでなければ makePerson に渡して返します。
// 例　registerPerson(" 空 "," 木下 ") → {firstName:"空",lastName:"木下"}
//
// 復習　問5、問12、01章Q05問9、01章Q06問12

export function makePerson() {}
