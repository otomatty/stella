// 問19 図形の寸法を指定の倍率で変える
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Shape 型は定義済み（kind で円・正方形を見分ける）。
// assertNever は定義済み。
//
// 1. scaleShape
//   引数: shape（Shape）
//   引数: k（number）※ 倍率
//   戻り値: Shape
//     "circle" → radius を k 倍した新しい円
//     "square" → size を k 倍した新しい正方形
//   条件:
//     - function で宣言し、shape.kind を switch で分ける
//     - default では shape をそのまま assertNever に渡し、その結果を返す
//   例: scaleShape({ kind: "square", size: 2 }, 3) → { kind: "square", size: 6 }
//
// 2. scaleAll
//   引数: shapes（readonly Shape[]）
//   引数: factor（unknown）※ 倍率
//   戻り値: Shape[]
//     factor が有限の正の数以外 → Error を投げる（メッセージは自由）
//     それ以外 → 各図形を scaleShape で変換した新しい配列
//   条件: 元の配列と各図形を変えず、入力順を保つ
//   例:
//     shapes: [{ kind: "square", size: 3 }, { kind: "circle", radius: 2 }]
//     factor: 0.5
//     結果: [{ kind: "square", size: 1.5 }, { kind: "circle", radius: 1 }]
//
// 復習 問7、問8、問16、04章Q03問17、04章Q05問1、04章Q06問3

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Shape = { kind: "circle"; radius: number } | { kind: "square"; size: number };

export function scaleShape() {}
