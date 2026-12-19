// 問1 型 CategoryCount を、キーが Category、値が数値の Record として作る
//
// 入力: 定義済みの型 Category（"food" | "drink" | "other"）
// 出力: export する型 CategoryCount。
// Category の各値をキー、数値を値にしたオブジェクトの型（{ food: number; drink: number;
// other: number }）と同じになる
// 例:
//   const c: CategoryCount = { food: 1, drink: 2, other: 0 }  // 代入できる
//   const c: CategoryCount = { food: 1, drink: 2 }  // 代入できない（other が足りない）
// 条件:
//   - キーを手で書き並べず、Record を使って作る
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// CategoryCount（Record）。

export type Category = "food" | "drink" | "other";

// ここに型 CategoryCount を書く
