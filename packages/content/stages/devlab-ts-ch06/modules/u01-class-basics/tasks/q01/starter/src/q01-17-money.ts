// 問17 同じ通貨の金額を足し、読みやすい形で表示する
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Money
//   コンストラクタの引数: amount（number）※ 金額。フィールド amount に入れる
//   コンストラクタの引数: currency（string）※ 通貨。フィールド currency に入れる
//
// メソッド add
//   引数: other（Money）※ 足す金額
//   戻り値: Money
//     通貨が同じ → 金額を足した新しい Money
//     通貨が違う → "通貨が違います" の Error を投げる
//   条件: 元の金額は変えない
//
// メソッド format
//   引数: なし
//   戻り値: string
//     3桁ごとにカンマを入れた金額の後ろに通貨を付けた "1,200円" の形
//   例: new Money(1000, "円").add(new Money(200, "円")).format() → "1,200円"
//
// メソッド sum
//   引数: ...others（Money[]）※ 足す金額。個数は自由
//   戻り値: Money
//     自分と others の合計を持つ新しい Money。追加が空なら同額の新しい Money
//   条件:
//     - others を前から順に add で足す。通貨が違えば add の Error がそのまま出る
//     - 自分と others の金額は変えない
//   例:
//     const a = new Money(1, "円");
//     const b = new Money(500, "円");
//     a.sum(b, b).format() → "1,001円"
//     a.sum() === a → false
//
// 復習 問6、問13、問14、04章Q05問6、05章Q05問18

export class Money {}
