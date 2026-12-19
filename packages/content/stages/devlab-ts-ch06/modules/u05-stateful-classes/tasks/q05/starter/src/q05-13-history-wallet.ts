// 問13 HistoryWallet。deposit(n) と withdraw(n)（残高不足は "残高が足りません" の Error）は、
// 変えた後の残高を返す。history() で "+1000"、"-300" の形の履歴を返す
//     例: deposit(1000)、withdraw(300) → history() は ["+1000", "-300"]
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 中の配列のコピーを返してください。
// apply(changes: readonly number[]): boolean は正の値を入金、負の値の絶対値を出金し、0を飛ばします。
//   途中で残高不足なら今回の操作の残高と履歴をすべて元に戻して false、成功なら true です。
//   history はコピーを返します。
//
// 復習　問5、問11、問12、06章Q01問8、06章Q02問11、06章Q04問5

export class HistoryWallet {}
