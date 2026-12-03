// 問4 型 ReadonlyProfile を Profile から作る
//
// 入力: 定義済みの型 Profile
// 出力: export する型 ReadonlyProfile。Profile のすべてのプロパティを読み取り専用にした型（省略できるプロパティは省略できるまま）
// 例:
//   const p: ReadonlyProfile = { name: "a" }  // 代入できる（email と age は省略できる）
//   p.name = "b"  // 代入できない（読み取り専用）
// 条件:
//   - プロパティを手で書き並べず、Readonly を使って作る

export type Profile = { name: string; email?: string; age?: number };

// ここに型 ReadonlyProfile を書く
