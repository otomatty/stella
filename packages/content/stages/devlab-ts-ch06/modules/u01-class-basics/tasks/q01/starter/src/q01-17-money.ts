// 問17 Money(amount, currency)。add(other) で、同じ通貨なら合計した新しい Money を返す。
// 通貨が違えば "通貨が違います" の Error。format() で "1,200円" の形（金額 + 通貨）を返す
//     例: new Money(1000, "円").add(new Money(200, "円")).format() → "1,200円"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
// フィールドは public（修飾子なし）でかまいません。
// sum(...others: Money[]): Money は自分と追加の金額を add で順に足します。
//   追加が空でも同額の新しい Money を返し、元の金額は変えません。
//
// 復習　問6、問13、問14、04章Q05問6、05章Q05問18

export class Money {}
