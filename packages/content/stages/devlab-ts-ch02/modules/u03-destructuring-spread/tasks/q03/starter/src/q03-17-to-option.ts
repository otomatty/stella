// 問17 分割代入で名前を付け替えて（const { id: value, name: label } = item）、{ value, label } を返す
//     例: toOption(りんご) → { value: 1, label: "りんご" }
// 引数と戻り値には型注釈を付けます。
// 定義済みの Item 型を使います。
//
// 追加する関数も同じファイルから export します。
// purchaseOption(item: Item, options: { label?: string }): { value: number; label: string; disabled: boolean }
// toOption の結果を広げ、表示名の後ろに「（売切）」または「（残り◯）」を付けます。
// label は省略時だけ商品の名前を使い、在庫が0なら disabled にします。
// 例　purchaseOption({id:4,name:"梨",price:20,stock:0},{}) → {value:4,label:"梨（売切）",disabled:true}
// toOption は function で宣言し、分割代入を使います。
//
// 復習　問1、問14、問16、02章Q01問7、02章Q02問16

export type Item = { id: number; name: string; price: number; stock: number };

export function toOption() {}
