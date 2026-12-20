// 問5 Wallet(balance) の withdraw(n) は残高を減らして返す（残高より多ければ "残高が足りません" の
// Error）。Wallet を継承した OverdraftAccount(balance, limit) は、残高が -limit になるまで引き出せる。
// balance は protected にする
//     例: new OverdraftAccount(100, 500).withdraw(300) → -200
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
// 子クラスの constructor では、最初に super(…) で親の constructor を呼んでください。
// ここに Wallet と OverdraftAccount を書く
//
// 復習 問3、問4、06章Q01問8、06章Q02問11
