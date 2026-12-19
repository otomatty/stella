// 問18 AdmissionTicket(price) の finalPrice() は price。
// それを継承した ChildTicket の finalPrice() は半額（切り捨て）
//     例: new ChildTicket(1500).finalPrice() → 750
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
// ここに AdmissionTicket と ChildTicket を書く
// interface Discount { apply(price: number): number } を宣言し export します。
//
// 追加する関数も同じファイルから export します。
// ticketTotal(tickets: readonly AdmissionTicket[], discounts: readonly Discount[]): number
// 各券で finalPrice を求め、割引を左から順に適用してから合計します。割引後の金額は0以上です。
// 例　ticketTotal([new AdmissionTicket(21),new ChildTicket(21)],[{apply:n=>n-2},
//   {apply:n=>Math.floor(n/2)}]) → 13
//
// 復習　問2、問9、問16、06章Q01問14、06章Q03問19
