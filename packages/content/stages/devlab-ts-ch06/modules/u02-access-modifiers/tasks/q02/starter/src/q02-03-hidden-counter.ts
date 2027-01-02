// 問3 数をクラスの外から直接書き換えられないカウンターを作る
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
// 0 で始めるフィールドには、値から型が決まるので型注釈を付けない。
//
// クラス HiddenCounter
//   フィールド: private count（number）※ 始めは 0。カウンターごとに持つ
//
// メソッド increment
//   引数: なし
//   戻り値: number
//     count を1増やし、増やした後の値を返す
//
// メソッド current
//   引数: なし
//   戻り値: number
//     今の count
//   例:
//     const c = new HiddenCounter();
//     c.increment() → 1
//     c.increment() → 2
//     c.current() → 2
//
// 復習 問1、問2、06章Q01問4

export class HiddenCounter {}
