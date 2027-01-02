// 問5 残高が足りなくても、決めた額まで引き出せる口座を作る
// クラスを2つ書く。どちらも export し、フィールド・引数・戻り値に型注釈を付ける。
// 親のメソッドを上書きするときは override を付ける。
//
// 1. クラス Wallet
//   コンストラクタの引数: balance（number）※ 始めの残高。protected のフィールド balance に入れる
//
// メソッド withdraw
//   引数: n（number）
//   戻り値: number
//     n が balance より大きい → "残高が足りません" の Error を投げる
//     それ以外 → balance から n を引き、引いた後の残高を返す
//   例:
//     new Wallet(100).withdraw(30) → 70
//     new Wallet(100).withdraw(300) → Error "残高が足りません" を投げる
//
// 2. クラス OverdraftAccount extends Wallet
//   コンストラクタの引数: balance（number）※ 始めの残高
//   コンストラクタの引数: limit（number）※ 残高は -limit まで下げられる
//   条件: constructor の最初に super(balance) を呼ぶ
//
// 上書きするメソッド withdraw
//   引数: n（number）
//   戻り値: number
//     引いた後の残高が -limit より小さくなる → "残高が足りません" の Error を投げる
//     それ以外 → balance から n を引き、引いた後の残高を返す
//   例:
//     const account = new OverdraftAccount(100, 500);
//     account.withdraw(300) → -200
//     account.withdraw(400) → Error "残高が足りません" を投げる
//
// 復習 問3、問4、06章Q01問8、06章Q02問11

// ここから下に書く
