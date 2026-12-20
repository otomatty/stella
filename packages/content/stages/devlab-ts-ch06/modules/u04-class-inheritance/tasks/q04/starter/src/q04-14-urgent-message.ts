// 問14 Message(text) の format() は text。Message を継承した UrgentMessage の format() は "【至急】" + 親の結果
//     例: new UrgentMessage("集合").format() → "【至急】集合"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
// 親の format() は super.format() で呼んでください。
// ここに Message と UrgentMessage を書く
//
// 追加する関数も同じファイルから export します。
// inbox(items: readonly Message[]): string[]
// UrgentMessage を先に、他のメッセージを後に、両グループ内の順を保って format の結果を並べます。
// 例 inbox(Object.freeze([new Message("a"),new UrgentMessage("b"),new Message("c"),
//   new UrgentMessage("d")])) → ["【至急】b","【至急】d","a","c"]
//
// 復習 問7、問11、問13、06章Q01問10、06章Q03問11
