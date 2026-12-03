// 問1 型 PartialOptions を Options から作る（すべて省略できる）
//
// 入力: 定義済みの型 Options
// 出力: export する型 PartialOptions。Options のすべてのプロパティを省略できるようにした型（{ size?: number; color?: string; bold?: boolean }）と同じになる
// 例:
//   const o: PartialOptions = {}  // 代入できる
//   const o: PartialOptions = { size: 12 }  // 代入できる
//   const o: PartialOptions = { size: "12" }  // 代入できない
// 条件:
//   - プロパティを手で書き並べず、Partial を使って作る

export type Options = { size: number; color: string; bold: boolean };

// ここに型 PartialOptions を書く
