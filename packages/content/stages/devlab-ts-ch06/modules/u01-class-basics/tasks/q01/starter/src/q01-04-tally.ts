// 問4 呼び出すたびに数を増やすカウンターを作る
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
// 0 で始めるフィールドには、値から型が決まるので型注釈を付けない。
//
// クラス Tally
//   フィールド: count（number）※ 始めは 0。カウンターごとに持つ
//
// メソッド increment
//   引数: なし
//   戻り値: number
//     count を1増やし、増やした後の値を返す
//   例:
//     const t = new Tally();
//     t.increment() → 1
//     t.increment() → 2
//
// 復習 問1、01章Q01問15

export class Tally {}
