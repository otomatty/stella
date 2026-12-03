// 問2 型 ProductKey を keyof Product で作る
//
// 入力: 定義済みの型 Product
// 出力: export する型 ProductKey。Product のプロパティ名のユニオン型（"code" | "price" | "stock"）と同じになる
// 例:
//   const k: ProductKey = "price"  // 代入できる
//   const k: ProductKey = "name"  // 代入できない
// 条件:
//   - プロパティ名を手で書き並べず、Product の型から作る

export type Product = { code: string; price: number; stock: number };

// ここに型 ProductKey を書く
