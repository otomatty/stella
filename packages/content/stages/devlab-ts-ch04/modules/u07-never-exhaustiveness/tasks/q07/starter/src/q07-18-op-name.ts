// 問18 演算の名前と計算結果を表示する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
// Op 型と assertNever は定義済み。
//
// 1. opName
//   引数: op（Op）
//   戻り値: "足し算" | "引き算" | "掛け算"
//     "add" → "足し算"
//     "sub" → "引き算"
//     "mul" → "掛け算"
//   条件:
//     - function で宣言し、op を switch で分ける
//     - default では op をそのまま assertNever に渡し、その結果を返す
//   例: opName("add") → "足し算"
//
// 2. operationText
//   引数: value（unknown）※ 演算の種類
//   引数: a（number）
//   引数: b（number）
//   戻り値: string
//     value が Op の候補以外 → "演算不正" の Error を投げる
//     それ以外 → 演算名と計算結果を ": " でつないだ文字列
//   条件:
//     - "add" は a + b、"sub" は a - b、"mul" は a × b
//     - 演算名には opName を使う
//   例: operationText("mul", 2, 4) → "掛け算: 8"
//
// 復習 問5、問6、問16、04章Q02問3、04章Q05問3、04章Q06問1

export function assertNever(value: never): never {
  throw new Error(`想定していない値です: ${JSON.stringify(value)}`);
}

export type Op = "add" | "sub" | "mul";

export function opName() {}
