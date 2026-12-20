// 問15 2つのオブジェクト { name } の name が同じなら true
//     例: isSameName({ name: "山田" }, { name: "山田" }) → true
// 引数と戻り値には型注釈を付けます。
// オブジェクトの型は { name: string; age: number } のように書きます。型に type で名前を付けてもかまいません。
//
// 追加する関数も同じファイルから export します。
// sameMember(a: { name: string; age: number }, b: { name: string; age: number }): boolean
// 前後の空白と英字の大小を無視して isSameName で名前を比較し、名前が空欄でなく、
// 年齢も一致する場合だけ true にします。
// 例 sameMember({name:" Ada ",age:20},{name:"ada",age:20}) → true
//
// 復習 問1、問6、問13、01章Q05問9、01章Q06問12

export function isSameName() {}
