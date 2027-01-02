// 問19 取り消しとやり直しができるカウンターと、上限のあるカウンターを作る
// クラスを2つ書く。どちらも export し、フィールド・引数・戻り値に型注釈を付ける。
// 0 で始めるフィールドには、値から型が決まるので型注釈を付けない。
// 親のメソッドを上書きするときは override を付ける。
//
// 1. クラス UndoCounter
//   条件: 値や操作の記録は private のフィールドに持つ（名前は自由）。値は 0 から始める
//
// メソッド increment
//   引数: なし
//   戻り値: void
//     値を1増やし、やり直しの記録をすべて消す
//
// メソッド undo
//   引数: なし
//   戻り値: void
//     直前の increment を取り消す。取り消すものがなければ何もしない
//
// メソッド redo
//   引数: なし
//   戻り値: boolean
//     取り消した操作がある → 直前に取り消した1件をやり直して true
//     取り消した操作がない → 何もせず false
//
// メソッド value
//   引数: なし
//   戻り値: number
//     今の値
//   例:
//     const c = new UndoCounter();
//     c.increment();
//     c.increment();
//     c.undo();
//     c.value() → 1
//     c.redo() → true
//     c.value() → 2
//
// メソッド run
//   引数: ...ops（("inc" | "undo" | "redo")[]）※ "inc" は increment を表す
//   戻り値: number[]
//     ops を順に実行し、各操作の直後の値を並べた配列
//   例: new UndoCounter().run("inc", "inc", "undo", "redo") → [1, 2, 1, 2]
//
// 2. クラス LimitedCounter extends UndoCounter
//   コンストラクタの引数: limit（number）※ 上限。0以上の整数
//   条件:
//     - constructor の最初に super() を呼ぶ
//     - run の途中で increment が Error になったら、そこまでの操作を残して中断する
//
// 上書きするメソッド increment
//   引数: なし
//   戻り値: void
//     値が limit 以上 → "上限です" の Error を投げる
//     それ以外 → 親の increment を呼ぶ
//   例:
//     const limited = new LimitedCounter(1);
//     limited.run("inc", "undo", "inc") → [1, 0, 1]
//     limited.increment() → Error "上限です" を投げる
//     limited.value() → 1
//
// 復習 問2、問11、問18、06章Q01問19、06章Q02問3、06章Q04問8

export class UndoCounter {}
