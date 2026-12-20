// 問19 型 Contact（{ by: "email"; address } か { by: "phone"; number }）を定義して export し、
// contactText(contact: Contact) を書く。「メール: a@example.com」「電話: 090-…」
//     例: contactText({ by: "email", address: "a@example.com" }) → "メール: a@example.com"
// 引数と戻り値に型注釈を付ける。
// type と | を使い、判別可能なユニオン型を定義する。
//
// 追加する関数も同じファイルから export します。
// primaryContact(contacts: readonly Contact[], prefer: "email" | "phone"): string | null
// 値の前後の空白を取り、空欄を除きます。
// 希望する種類の先頭を選び、なければ有効な連絡先の先頭を contactText で表示します。全て空なら null。
// 入力は変えません。
// 例 primaryContact([{by:"phone",number:"03"},{by:"email",address:" x@y "},{by:"email",address:"z"}],
//   "email") → "メール: x@y"
//
// 復習 問8、問16、問17、01章Q05問9、03章Q02問2、03章Q03問19
// ここに型 Contact と関数 contactText を書く
