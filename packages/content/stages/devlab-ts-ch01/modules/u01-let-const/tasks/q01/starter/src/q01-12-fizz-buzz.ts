// 問12 倍数を文字列で表し、Fizz の数を数える
// 関数を2つ書く。1つ目は雛形を完成させる。
// 2つ目は function で宣言して追加する。引数と戻り値に型注釈を付けて export する。
//
// 1. fizzBuzz
//   引数: n（number）※ 整数。0や負の整数も可
//   戻り値: string
//     3と5の両方の倍数（0を含む） → "FizzBuzz"
//     3の倍数で5の倍数でない → "Fizz"
//     5の倍数で3の倍数でない → "Buzz"
//     どちらの倍数でもない → n を文字列にした値
//   条件:
//     - 倍数かどうかは余り（%）で調べる
//     - if 文で場合分けする
//   例: fizzBuzz(9) → "Fizz"
//   例: fizzBuzz(0) → "FizzBuzz"
//
// 2. fizzCount
//   引数: n（number）※ 0以上の整数
//   戻り値: number
//     n が0 → 0
//     n が1以上 → 1から n までで fizzBuzz が "Fizz" を返す数の個数
//   条件: "FizzBuzz" は数えない
//   例: fizzCount(15) → 4
//   例: fizzCount(0) → 0
//
// 復習 問5、問7、問11

export function fizzBuzz(n: number): string {
  // ここに書く
}
