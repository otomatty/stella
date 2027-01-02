// 問8 残高の範囲で支払える財布を作る
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Purse
//   コンストラクタの引数: money（number）※ 始めの残高。フィールド money に入れる
//
// メソッド spend
//   引数: amount（number）※ 支払額
//   戻り値: boolean
//     amount が負か残高より多い → 残高を変えず false
//     それ以外 → money から amount を引いて true
//   例:
//     const p = new Purse(50);
//     p.spend(-1) → false
//     p.spend(50) → true
//     p.spend(1) → false
//     p.money → 0
//
// 復習 問4、問6、04章Q01問3

export class Purse {}
