// 問11 Prepaid(initial)。残高は private。pay(n) で減らす（足りなければ "残高が足りません" の Error。
// 何も返さない）。getBalance() で返す
//     例: new Prepaid(1000) で pay(300) → getBalance() は 700
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
// payAll(...amounts: number[]): boolean は正の整数の支払いを pay で順に処理し、
//   成功したら true を返します。残高不足になったら今回の開始時の残高に戻して false を返します。
//
// 復習 問7、問8、問9、04章Q05問6、05章Q05問18、06章Q01問8

export class Prepaid {}
