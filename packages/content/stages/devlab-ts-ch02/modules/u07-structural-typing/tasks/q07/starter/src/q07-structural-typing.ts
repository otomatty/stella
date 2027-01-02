// 問題
// 共通の幅と高さを使って、横長の図形を選び面積を集計する。
// 型を1つ、関数を4つ書く。すべて export する。
// Rect 型、Photo 型、Banner 型は定義済み。
// 3つの型は名前も用途も違うが、幅と高さを持つ。
//
// 1. 型 Size
//   幅を表す width と高さを表す height を持つ。どちらも数値
//
// 2. area
//   引数: size（Size）
//   戻り値: number
//     width × height
//   条件: Rect、Photo、Banner のどれも受け取る
//   例: area({ width: 3, height: 4 }) → 12
//
// 3. totalArea
//   引数: sizes（readonly Size[]）
//   戻り値: number
//     各図形の面積の合計。空の配列なら0
//   条件: Rect、Photo、Banner が混ざった配列も受け取る
//   例: totalArea([{ width: 3, height: 4 }, { width: 4, height: 2 }]) → 20
//   例: totalArea([]) → 0
//
// 4. isLandscape
//   引数: size（Size）
//   戻り値: boolean
//     幅が高さより大きい → true
//     それ以外 → false（幅と高さが同じ場合も含む）
//   条件: Rect、Photo、Banner のどれも受け取る
//   例: isLandscape({ width: 4, height: 2 }) → true
//   例: isLandscape({ width: 5, height: 5 }) → false
//
// 5. landscapeReport
//   引数: sizes（readonly Size[]）
//   引数: options（{ max?: number }）※ max は選ぶ件数の上限。0以上の整数
//   戻り値: { area: number; indices: number[] }
//     area → 選んだ図形の合計面積。0件なら0
//     indices → 選んだ図形の元の位置（0から数える）の配列。0件なら []
//   条件:
//     - 横長かどうかは isLandscape で調べる
//     - area で面積を求め、大きい順に最大 max 件を選ぶ
//     - 面積が同じなら入力順。max を省略したら横長の図形をすべて選ぶ
//     - 選んだ図形の面積の合計には totalArea を使う
//     - 幅と高さがあれば、追加の項目が異なる図形が混ざってもよい
//     - 元の配列を変えない
//   例:
//     sizes: [
//       { width: 4, height: 2 }, { width: 3, height: 3 },
//       { width: 8, height: 1 }, { width: 6, height: 2 },
//     ]
//     options: { max: 2 }
//     結果: { area: 20, indices: [3, 0] }
//   例: landscapeReport([{ width: 4, height: 1 }], { max: 0 }) → { area: 0, indices: [] }
//   （図は Web の問題ページにあります）
//
// 復習 問12、問19、問20、02章Q02問6、02章Q05問9、02章Q06問20

export type Rect = { width: number; height: number };
export type Photo = { url: string; width: number; height: number };
export type Banner = { text: string; color: string; width: number; height: number };

export type Size = unknown;

export function area() {}

export function totalArea() {}

export function isLandscape() {}
