// 問18 AdmissionTicket(price) の finalPrice() は price。それを継承した ChildTicket の finalPrice() は半額（切り捨て）
//     例: new ChildTicket(1500).finalPrice() → 750
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
export class AdmissionTicket {
  constructor(readonly price: number) {}

  finalPrice(): number {
    return this.price;
  }
}

export class ChildTicket extends AdmissionTicket {
  override finalPrice(): number {
    return Math.floor(super.finalPrice() / 2);
  }
}

export interface Discount {
  apply(price: number): number;
}
export function ticketTotal(
  tickets: readonly AdmissionTicket[],
  discounts: readonly Discount[],
): number {
  let total = 0;
  for (const t of tickets) {
    let price = t.finalPrice();
    for (const d of discounts) {
      price = d.apply(price);
    }
    total += price;
  }
  return total;
}
