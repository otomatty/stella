// 問18 大人券と子ども券に割引を順に当てはめ、支払額を合計する
// クラスを2つ、インターフェースを1つ、関数を1つ書く。すべて export し、フィールド・引数・戻り値に型注釈を付ける。
// 親のメソッドを上書きするときは override を付ける。
//
// 1. クラス AdmissionTicket
//   コンストラクタの引数: price（number）※ 券の価格。フィールド price に入れる
//
// メソッド finalPrice
//   引数: なし
//   戻り値: number
//     price
//   例: new AdmissionTicket(1500).finalPrice() → 1500
//
// 2. クラス ChildTicket extends AdmissionTicket
//   コンストラクタの引数: AdmissionTicket と同じ
//
// 上書きするメソッド finalPrice
//   引数: なし
//   戻り値: number
//     price の半額。1円未満は切り捨て
//   例: new ChildTicket(999).finalPrice() → 499
//
// 3. インターフェース Discount
//   メソッド: apply(price: number): number
//
// 4. ticketTotal
//   引数: tickets（readonly AdmissionTicket[]）
//   引数: discounts（readonly Discount[]）※ 割引がなければ券の価格をそのまま使う。割引後の価格が0より小さくなるものは渡されない
//   戻り値: number
//     割引後の各券の価格の合計。券がなければ 0
//   条件:
//     - 各券の finalPrice() を出発点に、割引を左から順に適用する
//     - Discount と同じ形のオブジェクトリテラルも使える
//   例:
//     ticketTotal([new AdmissionTicket(21), new ChildTicket(21)],
//       [{ apply: (n) => n - 2 }, { apply: (n) => Math.floor(n / 2) }])
//       → 13
//
// 復習 問2、問9、問16、06章Q01問14、06章Q03問19

// ここから下に書く
