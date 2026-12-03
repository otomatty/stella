// 問3 型 ReadonlyOptions を Options から作る（すべて読み取り専用）
//
// 入力: 定義済みの型 Options
// 出力: export する型 ReadonlyOptions。Options のすべてのプロパティを読み取り専用にした型
// 例:
//   const o: ReadonlyOptions = { size: 12, color: "red", bold: true }  // 代入できる
//   o.size = 14  // 代入できない（読み取り専用）
// 条件:
//   - プロパティを手で書き並べず、Readonly を使って作る

export type Options = { size: number; color: string; bold: boolean };

// ここに型 ReadonlyOptions を書く
