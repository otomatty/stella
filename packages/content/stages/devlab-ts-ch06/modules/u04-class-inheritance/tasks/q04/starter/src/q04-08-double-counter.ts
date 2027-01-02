// 問8 一度に2増えるカウンターを作り、途中の値も集める
// クラスを2つ書く。どちらも export し、フィールド・引数・戻り値に型注釈を付ける。
// 0 で始めるフィールドには、値から型が決まるので型注釈を付けない。
// 親のメソッドを上書きするときは override を付ける。
//
// 1. クラス Counter
//   フィールド: value（number）※ 今の値。始めは 0
//
// メソッド increment
//   引数: なし
//   戻り値: number
//     value を1増やし、増やした後の値を返す
//   例: new Counter().increment() → 1
//
// 2. クラス DoubleCounter extends Counter
//   条件: Counter の value を引き継いで使う
//
// 上書きするメソッド increment
//   引数: なし
//   戻り値: number
//     value を2増やし、増やした後の値を返す
//   補足: super.increment() を2回呼んでもよい
//
// メソッド advance
//   引数: n（number）※ 呼ぶ回数。0以上の整数
//   戻り値: number[]
//     各回の increment の結果を呼んだ順に並べた配列。n が 0 なら []
//   条件: 今の状態から increment を n 回呼ぶ
//   例:
//     const counter = new DoubleCounter();
//     counter.increment() → 2
//     counter.advance(2) → [4, 6]
//     counter.advance(0) → []
//
// 復習 問5、問7、06章Q01問4、06章Q02問3、06章Q03問15

// ここから下に書く
