// 問13 入出金の履歴を残し、まとめて処理できる財布を作る
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
// 0 で始めるフィールドには、値から型が決まるので型注釈を付けない。
//
// クラス HistoryWallet
//   条件: 残高と履歴は private のフィールドに持つ（名前は自由）。残高は 0 から始める
//
// メソッド deposit
//   引数: n（number）※ 入金額
//   戻り値: number
//     n を足した後の残高
//   条件: 入金額を "+1000" の形で履歴に足す
//
// メソッド withdraw
//   引数: n（number）※ 出金額
//   戻り値: number
//     n を引いた後の残高
//   条件:
//     - n が残高より大きければ、"残高が足りません" の Error を投げる
//     - 出金できたときだけ、出金額を "-300" の形で履歴に足す
//
// メソッド history
//   引数: なし
//   戻り値: string[]
//     入出金を行った順に並べた履歴のコピー
//   例:
//     const w = new HistoryWallet();
//     w.deposit(1000) → 1000
//     w.withdraw(300) → 700
//     w.history() → ["+1000", "-300"]
//
// メソッド apply
//   引数: changes（readonly number[]）※ 順に処理する入出金
//   戻り値: boolean
//     途中で残高不足 → 残高も履歴も呼び出す前の状態に戻して false
//     最後まで処理できた → true
//   条件: 正の値は入金し、負の値は絶対値を出金する。0 は飛ばす
//   例:
//     const w = new HistoryWallet();
//     w.deposit(4);
//     w.apply([1, -6, 1]) → false
//     w.history() → ["+4"]
//     w.apply([-4, 0, 3]) → true
//     w.history() → ["+4", "-4", "+3"]
//
// 復習 問5、問11、問12、06章Q01問8、06章Q02問11、06章Q04問5

export class HistoryWallet {}
