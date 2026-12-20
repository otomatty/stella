// 問4 下の2つの関数 add と sub を、最後の export { … } の1行でまとめて export する（function の前に
// export は付けない）
//
// 入力: なし（このファイルの関数 add と sub を export する問題）
// 出力: ほかのファイルから import { add, sub } で使える 2 つの関数（add は 2 つの数の和、
// sub は差を返す）。関数の中身は変えない
// 例:
//   add(1, 2) → 3
//   sub(5, 3) → 2
// 条件:
//   - ファイルの最後に export { … } を 1 行書き、2 つをまとめて export する
//   - 関数の定義の前には export を付けない
//
// 復習 問1、問2、05章Q01問1

function add(a: number, b: number): number {
  return a + b;
}

function sub(a: number, b: number): number {
  return a - b;
}

// ここに export { … } を書く
