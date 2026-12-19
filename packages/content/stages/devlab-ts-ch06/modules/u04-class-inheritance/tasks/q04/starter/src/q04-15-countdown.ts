// 問15 Timer(seconds) の label() は "60秒"。Timer を継承した Countdown の label() は "残り60秒"
//     例: new Countdown(60).label() → "残り60秒"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
// ここに Timer と Countdown を書く
//
// 追加する関数も同じファイルから export します。
// within(timers: readonly Timer[], limit: number): string[]
// seconds は読み取り専用にします。指定秒数以下のものだけを短い順に並べ、label の結果を返します。
// 同じ秒数は入力順で、元の配列は変更しません。
// 例　within(Object.freeze([new Timer(20),new Countdown(20),new Timer(21),new Countdown(0)]),20) →
//   ["残り0秒","20秒","残り20秒"]
//
// 復習　問7、問10、問12、06章Q01問7、06章Q03問11
