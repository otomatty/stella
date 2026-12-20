// 問16 TodoStore。add(title) で ToDo を足して id（1から）を返す。
// toggle(id) で完了と未完了を切り替える（なければ "ToDo がありません: <id>" の Error。何も返さない）。
// remaining() で未完了の数を返す
//     例: add("a")、add("b")、toggle(1) → remaining() は 1
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// completeWhere(test: (title: string) => boolean): number[] で未完了のものだけを登録順に判定し、
//   合うものを toggle で完了にして、今回完了した id を順に返します。
//
// 復習 問7、問14、問15、06章Q01問16、06章Q02問15、06章Q03問12

export class TodoStore {}
