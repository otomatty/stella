// 問6 Book(title, price)。priceWithTax() で税込価格（10%。1円未満は切り捨て）を返す
//     例: new Book("入門", 1980).priceWithTax() → 2178
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// フィールドは宣言し、値は宣言時か constructor の中で設定してください。
// フィールドは public（修飾子なし）でかまいません。
export class Book {
  title: string;
  price: number;

  constructor(title: string, price: number) {
    this.title = title;
    this.price = price;
  }

  priceWithTax(): number {
    return Math.floor((this.price * 110) / 100);
  }

  label(): string {
    return `${this.title}：${this.priceWithTax()}円`;
  }
}
