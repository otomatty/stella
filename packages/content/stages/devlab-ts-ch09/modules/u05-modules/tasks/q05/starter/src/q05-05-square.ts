// 問5 下の関数 internalSquare を、square という名前で export する（export { 元の名前 as 新しい名前 }）
//
// 入力: なし（このファイルの関数 internalSquare を別名で export する問題）
// 出力: ほかのファイルから import { square } で使える関数 square（n の 2 乗を返す）。
// 関数の中身と元の名前 internalSquare は変えない
// 例:
//   square(3) → 9
// 条件:
//   - export { 元の名前 as 新しい名前 } の形で、square という名前で export する
//   - 関数 internalSquare 自体の名前は変えない
//
// 復習 問1、問4、05章Q01問1

function internalSquare(n: number): number {
  return n * n;
}

// ここに export { … as square } を書く
