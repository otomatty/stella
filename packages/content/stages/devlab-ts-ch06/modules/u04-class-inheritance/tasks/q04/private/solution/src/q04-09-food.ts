// 問9 Product(name, price) の priceWithTax() は税込（10%。1円未満は切り捨て）。Product を継承した Food は税率 8% にする
//     例: new Food("パン", 200).priceWithTax() → 216
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
export class Product {
  constructor(
    readonly name: string,
    readonly price: number,
  ) {}

  label(): string {
    return `${this.name}：${this.priceWithTax()}円`;
  }
  priceWithTax(): number {
    return Math.floor((this.price * 110) / 100);
  }
}

export class Food extends Product {
  override priceWithTax(): number {
    return Math.floor((this.price * 108) / 100);
  }
}
