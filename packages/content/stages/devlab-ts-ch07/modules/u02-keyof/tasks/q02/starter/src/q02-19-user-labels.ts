// 問19 型 UserLabels を、User のすべてのプロパティ名をキー、文字列を値にした型として作る（Record<keyof User, string>）。あわせて、その型の定数 USER_LABELS を export する（id は "ID"、name は "名前"、email は "メール"、age は "年齢"）
//
// 入力: 定義済みの型 User
// 出力: export する型 UserLabels と、その型の定数 USER_LABELS。UserLabels は User の各プロパティ名をキー、文字列を値にしたオブジェクトの型
//        USER_LABELS の値は id が "ID"、name が "名前"、email が "メール"、age が "年齢"
// 例:
//   USER_LABELS.email → "メール"
//   USER_LABELS.age → "年齢"
// 条件:
//   - キーを手で書き並べず、User の型から UserLabels を作る
//   - USER_LABELS には UserLabels の型注釈を付ける

export type User = { id: number; name: string; email: string; age: number };

// ここに型 UserLabels と定数 USER_LABELS を書く
