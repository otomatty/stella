// 問10 「名前（年齢歳）」を返す。Cat でも Dog でも渡せる
//     例: introduce(ミケ) → "ミケ（3歳）"
// 引数と戻り値には型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// adultLabel(x: {name: string; age: number}): string
// introduce の結果に、18歳以上なら「・成人」、それ以外は「・未成年」を付けます。
// 動物の種類を表す項目は使いません。
// 例　adultLabel({name:"山",age:18}) → "山（18歳）・成人"
//
// 復習　問3、問4、02章Q01問6、02章Q03問6

export type Cat = { name: string; age: number; meow: string };

export type Dog = { name: string; age: number; breed: string };

export function introduce() {}
