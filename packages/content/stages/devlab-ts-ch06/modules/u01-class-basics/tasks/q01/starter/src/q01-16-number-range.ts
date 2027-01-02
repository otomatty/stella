// 問16 範囲に入る数を調べ、条件に合う整数を取り出す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス NumberRange
//   コンストラクタの引数: start（number）※ 下限の整数。フィールド start に入れる
//   コンストラクタの引数: end（number）※ start 以上の整数。フィールド end に入れる
//
// メソッド includes
//   引数: n（number）
//   戻り値: boolean
//     n が start 以上 end 以下 → true
//     それ以外 → false
//   例: new NumberRange(3, 7).includes(3) → true
//
// メソッド size
//   引数: なし
//   戻り値: number
//     範囲に入る整数の個数（end - start + 1）
//   例: new NumberRange(3, 7).size() → 5
//
// メソッド select
//   引数: accept（(n: number) => boolean）※ 整数を受け取り、残すなら true を返す
//   戻り値: number[]
//     accept が true を返した整数を小さい順に並べた配列。なければ []
//   条件: start から end までの整数を小さい順に1度ずつ accept に渡す
//   例: new NumberRange(-1, 2).select((n) => n % 2 === 0) → [0, 2]
//
// 復習 問10、問13、問15、04章Q03問6、05章Q07問4

export class NumberRange {}
