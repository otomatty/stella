// 問16 name が max 文字より長ければ true
//     例: hasLongName(R2, 3) → false
// 引数と戻り値には型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// longNames(rows: readonly { name: string }[], max: number): [number, string][]
// name 以外の項目は不要です。前後の空白を除き、hasLongName で上限超過を判定し、[元の位置（0始まり）,
// 整えた名前] を元の順に並べます。
// 例　longNames([{name:" A "},{name:" Bee "},{name:"Cat"}],2) → [[1,"Bee"],[2,"Cat"]]
//
// 復習　問2、問12、問13、02章Q04問8、02章Q06問20

export type Robot = { name: string; version: number };

export type Product = { name: string; price: number; stock: number };

export function hasLongName() {}
