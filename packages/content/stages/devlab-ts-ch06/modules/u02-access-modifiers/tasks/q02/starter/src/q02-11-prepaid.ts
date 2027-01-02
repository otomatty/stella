// 問11 支払いをまとめて行い、残高が足りなければ元に戻す
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Prepaid
//   コンストラクタの引数: initial（number）※ 始めの残高。private のフィールドに入れる（名前は自由）
//
// メソッド pay
//   引数: n（number）※ 支払額
//   戻り値: void
//     残高から n を引く
//   条件: 残高が足りなければ、"残高が足りません" の Error を投げる
//
// メソッド getBalance
//   引数: なし
//   戻り値: number
//     今の残高
//
// メソッド payAll
//   引数: ...amounts（number[]）※ 支払額。各額は正の整数で、個数は自由
//   戻り値: boolean
//     すべて支払えた、または支払いがない → true
//     途中で残高不足 → 今回の payAll を始めた時点の残高に戻して false
//   条件: amounts を前から順に pay で処理し、残高不足ならそこで止める
//   例:
//     const p = new Prepaid(100);
//     p.pay(10);
//     p.payAll(45, 46) → false
//     p.getBalance() → 90
//     p.payAll(45, 45) → true
//     p.getBalance() → 0
//
// 復習 問7、問8、問9、04章Q05問6、05章Q05問18、06章Q01問8

export class Prepaid {}
