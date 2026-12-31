// 問8 図形の種類と寸法を表示する
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Shape 型は定義済み（kind で円・正方形を見分ける）。
// assertNever は定義済み。
//
// shapeLabel
//   引数: shape（Shape）
//   戻り値: string
//     "circle" → "円（半径 2）" の形
//     "square" → "正方形（1辺 3）" の形
//   条件:
//     - function で宣言し、shape.kind を switch で分ける
//     - default では shape をそのまま assertNever に渡し、その結果を返す
//   例: shapeLabel({ kind: "circle", radius: 2 }) → "円（半径 2）"
//
// 復習 問1、問7、03章Q04問2

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Shape = { kind: "circle"; radius: number } | { kind: "square"; size: number };

export function shapeLabel() {}
