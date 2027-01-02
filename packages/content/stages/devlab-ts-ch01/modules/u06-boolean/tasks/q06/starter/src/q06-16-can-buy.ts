// 問16 商品を買えるか調べる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. canBuy
//   引数: money（number）※ 所持金
//   引数: price（number）※ 価格
//   引数: inStock（boolean）※ 在庫があれば true
//   戻り値: boolean
//     所持金が価格以上で、在庫がある → true
//     それ以外 → false
//   補足: 判定式の結果は return の1行で返せる
//   例: canBuy(1000, 800, true) → true
//   例: canBuy(799, 800, true) → false
//
// 2. canOrder
//   引数: item（string）※ 品名
//   引数: count（number）※ 注文する個数。整数
//   引数: price（number）※ 1個の価格。整数
//   引数: money（number）※ 所持金。整数
//   引数: available（number）※ 在庫の個数。整数
//   戻り値: boolean
//     下の条件をすべて満たす → true
//     それ以外 → false
//   条件:
//     - 品名に空白以外の文字がある
//     - 注文する個数が1以上で、在庫の個数以下
//     - 1個の価格が0以上
//     - 合計額（1個の価格×個数）を払えるかを、canBuy で確かめる
//   例: canOrder("水", 3, 80, 240, 3) → true
//   例: canOrder("水", 2, 80, 159, 2) → false
//
// 復習 問1、問4、問8、01章Q02問5、01章Q05問9

export function canBuy() {}
