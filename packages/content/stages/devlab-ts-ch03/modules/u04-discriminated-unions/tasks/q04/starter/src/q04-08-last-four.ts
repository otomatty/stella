// 問8 card ならカード番号の末尾4桁、それ以外は undefined を返す
//     例: lastFour({ method: "card", cardNumber: "4111111111111234" }) → "1234"
// 引数と戻り値に型注釈を付ける。
// 定義済みの Payment 型を使い、method で場合を分ける。
//
// 追加する関数も同じファイルから export します。
// cardLabel(payment: Payment): string
// lastFour があるカードは「****」に続けて下4桁だけを返します。振込は銀行名だけ、現金は「現金」とします。
// 例　cardLabel({method:"card",cardNumber:"12340001"}) → "****0001"
//
// 復習　問6、問7、01章Q05問15、03章Q03問5

export type Payment =
  | { method: "cash" }
  | { method: "card"; cardNumber: string }
  | { method: "bank"; bankName: string };

export function lastFour() {}
