// 問題
// 銀行口座を表すクラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス BankAccount
//   コンストラクタの引数: id（string）※ 口座番号。readonly のフィールド id に入れる
//   コンストラクタの引数: initial（number）※ 始めの残高。省略すると 0
//   フィールド: private 残高（number）※ 始めは initial。名前は自由
//   フィールド: private readonly 入出金の履歴（string[]）※ 始めは []。名前は自由
//   条件:
//     - initial が負なら Error を投げる（メッセージは自由）
//     - 省略時の値は initial = 0 のように引数に書き、型注釈は付けない
//
// メソッド deposit
//   引数: amount（number）※ 入金額
//   戻り値: number
//     amount を入金し、入金後の残高を返す
//   条件:
//     - amount が 0 以下なら Error を投げる（メッセージは自由）
//     - 入金したら "入金 1000" の形で履歴の末尾に足す
//
// メソッド withdraw
//   引数: amount（number）※ 出金額
//   戻り値: number
//     amount が 0 以下 → Error を投げる（メッセージは自由）
//     amount が残高より多い → "残高が足りません" の Error を投げる
//     それ以外 → amount を出金し、出金後の残高を返す
//   条件: 出金したら "出金 300" の形で履歴の末尾に足す
//
// メソッド getBalance
//   引数: なし
//   戻り値: number
//     今の残高
//
// メソッド getHistory
//   引数: なし
//   戻り値: string[]
//     入出金順の履歴のコピー。書き換えても口座の履歴は変わらない
//   例:
//     const a = new BankAccount("A-002");
//     a.deposit(1000) → 1000
//     a.withdraw(300) → 700
//     a.getBalance() → 700
//     a.getHistory() → ["入金 1000", "出金 300"]
//
// メソッド transfer
//   引数: to（BankAccount）※ 振込先
//   引数: amount（number）※ 振込額
//   戻り値: void
//     自分から出金し、to に入金する
//   条件:
//     - to が自分自身、amount が 0 以下、または残高不足なら Error を投げる（メッセージは自由）
//     - 成功時は振込元に出金、振込先に入金の履歴を足す
//     - 失敗時は両方の残高と履歴を変えない
//   例:
//     const a = new BankAccount("a", 20);
//     const b = new BankAccount("b");
//     a.transfer(b, 10);
//     a.transfer(b, 11) → Error を投げる
//     a.getBalance() → 10
//     b.getBalance() → 10
//     a.getHistory() → ["出金 10"]
//     b.getHistory() → ["入金 10"]
//
// 復習 問8、問11、問20、04章Q05問6、06章Q01問17

export class BankAccount {}
