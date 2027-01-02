// 問5 指定された演算で計算する
// 次の関数を書く。引数と戻り値に型注釈を付ける。
// Op 型と assertNever は定義済み。
//
// applyOp
//   引数: op（Op）※ 演算の種類
//   引数: a（number）
//   引数: b（number）
//   戻り値: number
//     "add" → a + b
//     "sub" → a - b
//     "mul" → a × b
//   条件:
//     - function で宣言し、op を switch で分ける
//     - default では op をそのまま assertNever に渡し、その結果を返す
//   例: applyOp("mul", 3, 4) → 12
//
// 復習 問2、問3、04章Q02問3

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Op = "add" | "sub" | "mul";

export function applyOp() {}
