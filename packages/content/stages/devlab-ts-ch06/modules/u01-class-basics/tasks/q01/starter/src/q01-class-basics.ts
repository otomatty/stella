// 問題
// クラスを2つ、関数を1つ書く。すべて export し、フィールド・引数・戻り値に型注釈を付ける。
//
// 1. クラス Counter
//   コンストラクタの引数: start（number）※ 始めの値。省略すると 0
//   フィールド: count（number）※ 今の値。始めは start
//   条件:
//     - start を別のフィールドに残す（名前は自由）
//     - 省略時の値は start = 0 のように引数に書き、型注釈は付けない
//
// メソッド increment
//   引数: なし
//   戻り値: number
//     count を1増やし、増やした後の値を返す
//
// メソッド decrement
//   引数: なし
//   戻り値: number
//     count を1減らし、減らした後の値を返す。0より小さくしない
//
// メソッド reset
//   引数: なし
//   戻り値: void
//     count を start に戻す
//   例:
//     const c = new Counter(5);
//     c.decrement() → 4
//     c.increment() → 5
//     c.increment() → 6
//     c.reset();
//     c.count → 5
//
// 2. クラス Temperature
//   コンストラクタの引数: celsius（number）※ 摂氏。フィールド celsius に入れる
//
// メソッド toFahrenheit
//   引数: なし
//   戻り値: number
//     華氏（摂氏 × 9 ÷ 5 + 32）
//   例: new Temperature(25).toFahrenheit() → 77
//
// メソッド isFreezing
//   引数: なし
//   戻り値: boolean
//     摂氏が 0 以下 → true
//     それ以外 → false
//   例: new Temperature(0).isFreezing() → true
//
// メソッド label
//   引数: なし
//   戻り値: string
//     摂氏に ℃ を付けた "25℃" の形
//   例: new Temperature(25).label() → "25℃"
//
// 3. frostReport
//   引数: values（readonly number[]）※ 摂氏の温度の並び
//   引数: count（Counter）※ 番号を数えるカウンター
//   戻り値: string[]
//     氷点以下の温度を入力順で "4: 0℃" の形にした配列。該当する温度がなければ []
//   条件:
//     - values が空でも、最初に渡された count を reset する
//     - 各値で Temperature を作り、isFreezing が true のときだけ数える
//     - 増やした後の番号と label の結果を ": " でつなぐ
//   例:
//     const c = new Counter(3);
//     c.increment();
//     frostReport([0, 1, -5], c) → ["4: 0℃", "5: -5℃"]
//     c.count → 5
//     frostReport([], c) → []
//     c.count → 3
//
// 復習 問4、問11、問16、05章Q02問13、05章Q07問4

export class Counter {}

export class Temperature {}
