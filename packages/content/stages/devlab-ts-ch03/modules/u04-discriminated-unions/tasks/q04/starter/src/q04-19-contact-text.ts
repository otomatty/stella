// 問19 連絡先を表示し、希望に合う連絡先を選ぶ
// 型を1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. 型 Contact
//   by が "email" → address（string）
//   by が "phone" → number（string）
//   条件: type と | で、by で見分けられるユニオン型を書く
//
// 2. contactText
//   引数: contact（Contact）
//   戻り値: string
//     by が "email" → address を入れて "メール: a@example.com" の形
//     by が "phone" → number を入れて "電話: 090-0000-0000" の形
//   例: contactText({ by: "email", address: "a@example.com" }) → "メール: a@example.com"
//
// 3. primaryContact
//   引数: contacts（readonly Contact[]）
//   引数: prefer（"email" | "phone"）※ 優先する連絡先の種類
//   戻り値: string | null
//     希望の種類に有効な連絡先がある → その種類の最初の表示
//     希望の種類に有効な連絡先がない → 有効な連絡先のうち最初の表示
//     有効な連絡先がない（空の配列も含む） → null
//   条件:
//     - 値の前後の空白を除き、空になった連絡先は候補から外す
//     - 整えた値を contactText で表示する
//     - 入力は変えない
//   例:
//     contacts: [{ by: "email", address: " " }, { by: "phone", number: " 01 " }]
//     prefer: "email"
//     結果: "電話: 01"
//   （図は Web の問題ページにあります）
//
// 復習 問8、問16、問17、01章Q05問9、03章Q02問2、03章Q03問19

// ここから下に書く
