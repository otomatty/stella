// 問13 サイコロで出せる目だけを合計する
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Dice
//   コンストラクタの引数: faces（number）※ 面の数。フィールド faces に入れる
//
// メソッド isValid
//   引数: n（number）
//   戻り値: boolean
//     n が 1 以上 faces 以下の整数 → true
//     それ以外 → false
//   例: new Dice(6).isValid(1.5) → false
//
// メソッド total
//   引数: ...rolls（number[]）※ 出目。個数は自由
//   戻り値: number
//     有効な出目の合計。同じ出目も毎回足し、有効な出目がなければ 0
//   条件: 出目ごとに isValid で確かめる
//   例: new Dice(4).total(1, 2, 1.5, 4, 5) → 7
//
// 復習 問8、問9、問12、05章Q05問18、05章Q07問4

export class Dice {}
