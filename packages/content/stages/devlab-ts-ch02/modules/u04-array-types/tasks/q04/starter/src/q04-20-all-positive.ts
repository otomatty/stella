// 問20 すべての要素が0より大きければ true（every を使う）
//     例: allPositive([1, 2, 3]) → true
// 引数と戻り値には型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// shipment(lines: readonly { name: string; stock: number; count?: number }[]): { ready: boolean;
//   total: number; missing: string[] }
// 各行で個数が省略されたら1です。在庫と個数は整数です。
// shipment は function で宣言します。各行の stock と count は分割代入で取り出してください。
// 全行の個数が正であることを allPositive で確かめます。
// 在庫不足か個数が0以下の行の名前を入力順に missing に並べます。
// 1行以上あり全行が有効な場合だけ ready を true にし、その場合だけ個数の合計を total に入れます。
// ほかは total を0とします。
// 例 shipment([{name:"米",stock:2,count:2},{name:"茶",stock:1}]) → {ready:true,total:3,missing:[]}
//
// 復習 問14、問16、問19、02章Q01問9、02章Q02問18、02章Q03問15

export function allPositive() {}
