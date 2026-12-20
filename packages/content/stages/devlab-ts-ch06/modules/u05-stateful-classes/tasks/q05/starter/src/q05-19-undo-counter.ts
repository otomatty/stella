// 問19 UndoCounter。increment()（何も返さない）。
// undo() で直前の increment を取り消す（取り消すものがなければ何もしない）。value() で今の値を返す
//     例: increment() を2回、undo() → value() は 1
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// redo(): boolean は直前に取り消した操作を1件復活させます。実行できなければ false です。
//   新たに increment した時点でやり直しの履歴をすべて消します。
//   run(...ops: ("inc" | "undo" | "redo")[]): number[] では各操作直後の値を順に返します。
// さらに UndoCounter を継承する LimitedCounter(limit: number) を export します。limit は0以上の整数です。
// increment を上書きして上限に達していたら Error("上限です") とし、それ以外は親の処理を利用します。
// run で上限に達した後の増加で失敗したら、そこまでの操作を残して中断します。
//
// 復習 問2、問11、問18、06章Q01問19、06章Q02問3、06章Q04問8

export class UndoCounter {}
