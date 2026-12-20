// 問4 型 ReadonlyProfile を Profile から作る
//
// 入力: 定義済みの型 Profile
// 出力: export する型 ReadonlyProfile。
// Profile のすべてのプロパティを読み取り専用にした型（省略できるプロパティは省略できるまま）
// 例:
//   const p: ReadonlyProfile = { name: "a" }  // 代入できる（email と age は省略できる）
//   p.name = "b"  // 代入できない（読み取り専用）
// 条件:
//   - プロパティを手で書き並べず、Readonly を使って作る
// 型 FinalProfile も export してください。Required と Readonly を組み合わせ、
// 全項目を必須かつ読み取り専用にします。
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// ReadonlyProfile（Readonly）。
//
// 復習 問2、問3、07章Q01問3

export type Profile = { name: string; email?: string; age?: number };

// ここに型 ReadonlyProfile を書く
