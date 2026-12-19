// 問2 型 Schedule を、キーが Weekday、値が文字列の配列の Record として作る
//
// 入力: 定義済みの型 Weekday（"mon" | "tue" | "wed" | "thu" | "fri"）
// 出力: export する型 Schedule。
// Weekday の各値をキー、文字列の配列を値にしたオブジェクトの型（{ mon: string[]; tue: string[];
// … fri: string[] }）と同じになる
// 例:
//   const s: Schedule = { mon: ["会議"], tue: [], wed: [], thu: [], fri: [] }  // 代入できる
//   const s: Schedule = { mon: [] }  // 代入できない（残りの曜日が足りない）
// 条件:
//   - キーを手で書き並べず、Record を使って作る
// 型や関数の宣言に直接、次の型演算子・ユーティリティ型を使ってください。
// Schedule（Record）。
//
// 復習　問1、07章Q01問7、07章Q02問19

export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri";

// ここに型 Schedule を書く
