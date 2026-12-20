// 問17 Notifier の send(message) は "通知: message"。
// Notifier を継承した EmailNotifier(address) の send(message) は "メール(address): message"
//     例: new EmailNotifier("a@example.com").send("完了") → "メール(a@example.com): 完了"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
// 子クラスの constructor では、最初に super(…) で親の constructor を呼んでください。
// ここに Notifier と EmailNotifier を書く
//
// 追加する関数も同じファイルから export します。
// broadcast(to: readonly Notifier[], text: string, onError: (index: number) => void): string[]
// 各通知先の send を順番に呼び、成功時の結果だけを返します。例外が出たら0始まりの位置を onError に渡し、
// 次の通知先へ進みます。
//
// 復習 問1、問7、問14、04章Q05問6、06章Q02問17、06章Q03問9
