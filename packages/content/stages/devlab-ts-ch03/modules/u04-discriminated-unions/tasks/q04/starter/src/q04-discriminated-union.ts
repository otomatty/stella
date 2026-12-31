// 問題
// 図形を扱う型を1つ、関数を3つ書く。すべて export する。
//
// 1. 型 Shape
//   kind が "circle" → radius（number、半径）
//   kind が "rect" → width（number、幅）、height（number、高さ）
//   kind が "triangle" → base（number、底辺）、height（number、高さ）
//
// 2. area
//   引数: shape（Shape）
//   戻り値: number
//     kind が "circle" → Math.PI × 半径 × 半径
//     kind が "rect" → 幅 × 高さ
//     kind が "triangle" → 底辺 × 高さ ÷ 2
//   条件: switch を使うなら、すべての kind の case を書く
//   例: area({ kind: "triangle", base: 3, height: 4 }) → 6
//
// 3. describeShape
//   引数: shape（Shape）
//   戻り値: string
//     kind が "circle" → "円（半径 2）" の形
//     kind が "rect" → "長方形（3 × 4）" の形
//     kind が "triangle" → "三角形（底辺 3・高さ 4）" の形
//   条件: switch を使うなら、すべての kind の case を書く
//   補足: switch は04章で詳しく扱う
//   例: describeShape({ kind: "rect", width: 3, height: 4 }) → "長方形（3 × 4）"
//
// 4. largestShape
//   引数: shapes（readonly (Shape | null)[]）
//   引数: minimum（number）※ 対象にする面積の下限
//   戻り値: { label: string; area: number } | null
//     対象がない → null
//     対象がある → 面積が最大の図形について次の2つを返す
//       label → describeShape で作った説明
//       area → 面積を小数第1位までに四捨五入した値
//   条件:
//     - null と、面積が minimum 未満の図形は除く
//     - area で求めた面積を丸める前に比べ、同じなら最初の図形を選ぶ
//   例:
//     shapes: [null, { kind: "triangle", base: 2, height: 3 }, { kind: "circle", radius: 1 }]
//     minimum: 3
//     結果: { label: "円（半径 1）", area: 3.1 }
//   （図は Web の問題ページにあります）
//
// 復習 問1、問5、問20、03章Q01問14、03章Q02問17、03章Q03問13

export type Shape = unknown;

export function area() {}

export function describeShape() {}
