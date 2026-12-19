// 問17 Money(amount, currency)。add(other) で、同じ通貨なら合計した新しい Money を返す。通貨が違えば "通貨が違います" の Error。format() で "1,200円" の形（金額 + 通貨）を返す
//     例: new Money(1000, "円").add(new Money(200, "円")).format() → "1,200円"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
// フィールドは public（修飾子なし）でかまいません。
export class Money {
  amount: number;
  currency: string;

  constructor(amount: number, currency: string) {
    this.amount = amount;
    this.currency = currency;
  }

  add(other: Money): Money {
    if (other.currency !== this.currency) {
      throw new Error("通貨が違います");
    }
    return new Money(this.amount + other.amount, this.currency);
  }

  format(): string {
    return `${this.amount.toLocaleString("ja-JP")}${this.currency}`;
  }

  sum(...others: Money[]): Money {
    let result = new Money(this.amount, this.currency);
    for (const x of others) {
      result = result.add(x);
    }
    return result;
  }
}
