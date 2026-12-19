// 問7 Library。addBook(title)（何も返さない）。
// borrow(title) で貸し出す（ない本は "本がありません: <title>"、貸出中は "貸出中です: <title>" の Error。
// 何も返さない）。giveBack(title)（何も返さない）。available() で貸し出せる本の配列を返す
//     例: addBook("A")、borrow("A") → available() は []
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 中で持つ配列を返すときは、コピーを返してください。
//
// 復習　問5、問6、06章Q02問18

export class Library {}
