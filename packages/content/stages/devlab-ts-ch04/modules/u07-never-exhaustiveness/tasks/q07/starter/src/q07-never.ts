// 問題
// 関数を4つ書く。すべて export し、引数と戻り値に型注釈を付ける。
// Shape 型は定義済み（kind で円・正方形・三角形を見分ける）。
// タスクの状態を表す TaskStatus 型も定義済み。
//
// 1. assertNever
//   引数: value（never）
//   戻り値: never
//     呼ばれたら → Error を投げる（メッセージは自由）
//   補足: switch の default で使うと case の書き忘れが型エラーになる
//   例: Reflect.apply(assertNever, undefined, ["x"]) → Error を投げる
//
// 2. area
//   引数: shape（Shape）
//   戻り値: number
//     "circle" → Math.PI × 半径 × 半径
//     "square" → 1辺 × 1辺
//     "triangle" → 底辺 × 高さ ÷ 2
//   条件:
//     - function で宣言し、shape.kind を switch で分ける
//     - default では shape をそのまま assertNever に渡し、その結果を返す
//   例: area({ kind: "triangle", base: 3, height: 4 }) → 6
//
// 3. statusLabel
//   引数: status（TaskStatus）
//   戻り値: string
//     "todo" → "未着手"
//     "doing" → "作業中"
//     "review" → "確認待ち"
//     "done" → "完了"
//   条件:
//     - function で宣言し、status を switch で分ける
//     - default では status をそのまま assertNever に渡し、その結果を返す
//   例: statusLabel("review") → "確認待ち"
//
// 4. reviewArea
//   引数: items（readonly { shape: Shape; status: TaskStatus }[]）
//   引数: minimum（unknown）※ 面積の下限
//   戻り値: string[]
//     下限が有限の0以上の数以外 → Error を投げる（メッセージは自由）
//     それ以外 → 対象の図形を "確認待ち: 3.1" の形で表示した配列
//   条件:
//     - "done" を除き、area の結果が下限以上の図形を入力順に並べる
//     - 状態の表示には statusLabel を使う
//     - 面積は小数第1位まで表示する。整数にも ".0" を付ける
//   例:
//     items: [
//       { shape: { kind: "circle", radius: 1 }, status: "review" },
//       { shape: { kind: "square", size: 5 }, status: "done" },
//     ]
//     minimum: 3
//     結果: ["確認待ち: 3.1"]
//
// 復習 問7、問11、問19、04章Q02問20、04章Q03問15、04章Q05問1、04章Q06問3

export type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; size: number }
  | { kind: "triangle"; base: number; height: number };

export type TaskStatus = "todo" | "doing" | "review" | "done";

export function assertNever() {}

export function area() {}

export function statusLabel() {}
