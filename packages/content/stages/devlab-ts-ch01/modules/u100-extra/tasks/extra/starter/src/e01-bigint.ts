// 問1 階乗と並べ方の総数を求める
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. factorial
//   引数: n（bigint）
//   戻り値: bigint
//     n が正の数 → n の階乗
//     n が0n → 1n
//     n が負の数 → Error を投げる（メッセージは自由）
//   補足: 階乗は1 × 2 × … × n
//   例: factorial(5n) → 120n
//   例: factorial(25n) → 15511210043330985984000000n
//
// 2. permutations
//   引数: n（bigint）※ 選ぶ前の個数
//   引数: r（bigint）※ 選ぶ個数
//   戻り値: bigint
//     r が0nで n が0以上 → 1n
//     r が正の数で n 以下 → 異なる n 個から r 個を選んで順に並べる総数
//     それ以外 → Error を投げる（メッセージは自由）
//   条件: factorial を使う
//   補足: 並べ方の総数は n! ÷ (n−r)!
//   例: permutations(5n, 2n) → 20n
//   例: permutations(0n, 0n) → 1n
//
// 復習 01章Q01問6、01章Q04問5、01章Q06問18

export function factorial() {}
