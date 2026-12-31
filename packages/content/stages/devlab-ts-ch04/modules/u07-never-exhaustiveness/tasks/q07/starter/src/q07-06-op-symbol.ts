// 問6 演算を記号に変え、式と答えを表示する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Op 型と assertNever は定義済み。
//
// 1. opSymbol
//   引数: op（Op）※ 演算の種類
//   戻り値: "+" | "-" | "×"
//     "add" → "+"
//     "sub" → "-"
//     "mul" → "×"
//   条件:
//     - function で宣言し、op を switch で分ける
//     - default では op をそのまま assertNever に渡し、その結果を返す
//   例: opSymbol("sub") → "-"
//
// 2. formula
//   引数: a（number）
//   引数: op（Op）
//   引数: b（number）
//   戻り値: string
//     式と計算結果を "1 + 2 = 3" の形で並べた文字列
//   条件:
//     - 演算記号には opSymbol の結果を使う
//     - op を switch で分け、a と b の足し算、引き算、掛け算を行う
//     - default では op をそのまま assertNever に渡し、その結果を返す
//   例: formula(1, "add", 2) → "1 + 2 = 3"
//
// 復習 問2、問5、04章Q02問3、04章Q03問9

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Op = "add" | "sub" | "mul";

export function opSymbol() {}
