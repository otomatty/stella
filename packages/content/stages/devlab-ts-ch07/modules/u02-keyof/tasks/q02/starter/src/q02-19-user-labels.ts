// 問19 型 UserLabels を、User のすべてのプロパティ名をキー、
// 文字列を値にした型として作る（Record<keyof User, string>）。
// あわせて、その型の定数 USER_LABELS を export する（id は "ID"、name は "名前"、email は "メール"、
// age は "年齢"）
//
// 入力: 定義済みの型 User
// 出力: export する型 UserLabels と、その型の定数 USER_LABELS。
// UserLabels は User の各プロパティ名をキー、文字列を値にしたオブジェクトの型
//        USER_LABELS の値は id が "ID"、name が "名前"、email が "メール"、age が "年齢"
// 例:
//   USER_LABELS.email → "メール"
//   USER_LABELS.age → "年齢"
// 条件:
//   - キーを手で書き並べず、User の型から UserLabels を作る
//   - USER_LABELS には UserLabels の型注釈を付ける
//
// 追加する関数も同じファイルから export します。
// labeledDiff(a: User, b: User, keys: readonly (keyof UserLabels)[]): string[]
// 指定された項目で値が違うものを1項目1回、指定順に表示します。USER_LABELS を使って「日本語名: 前 →
// 後」の形にします。
// 例 labeledDiff({id:7,name:"空",age:0,email:"a"},{id:5,name:"水",age:3,email:"b"},["age","id","age",
//   "name"]) → ["年齢: 0 → 3","ID: 7 → 5","名前: 空 → 水"]
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// UserLabels（Record・keyof）。関数は function で宣言します。
//
// 復習 問12、問14、問17、05章Q07問4、07章Q01問19

export type User = { id: number; name: string; email: string; age: number };

// ここに型 UserLabels と定数 USER_LABELS を書く
