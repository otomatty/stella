// 問17 通知先を順に呼び、失敗した位置と成功した結果を分けて扱う
// クラスを2つ、関数を1つ書く。すべて export し、フィールド・引数・戻り値に型注釈を付ける。
// 親のメソッドを上書きするときは override を付ける。
//
// 1. クラス Notifier
//   コンストラクタの引数: なし
//
// メソッド send
//   引数: message（string）
//   戻り値: string
//     "通知: 完了" の形。コロンと半角スペースの後ろに message を入れる
//   例: new Notifier().send("完了") → "通知: 完了"
//
// 2. クラス EmailNotifier extends Notifier
//   コンストラクタの引数: address（string）※ メールアドレス
//   条件: constructor の最初に super() を呼ぶ
//
// 上書きするメソッド send
//   引数: message（string）
//   戻り値: string
//     "メール(a@example.com): 完了" の形。かっこ内は address
//   例: new EmailNotifier("a@example.com").send("完了") → "メール(a@example.com): 完了"
//
// 3. broadcast
//   引数: to（readonly Notifier[]）※ 通知先
//   引数: text（string）※ 通知する内容
//   引数: onError（(index: number) => void）※ 例外が出た通知先の位置を受け取る
//   戻り値: string[]
//     成功した send の結果を入力順に並べた配列。成功がなければ []
//   条件:
//     - 各通知先の send(text) を入力順に呼ぶ
//     - send が例外を投げたら、0から数えた位置を onError に渡し、次の通知先へ進む
//   例:
//     const to = [new Notifier(), new EmailNotifier("A")];
//     broadcast(to, "休み", () => undefined) → ["通知: 休み", "メール(A): 休み"]
//
// 復習 問1、問7、問14、04章Q05問6、06章Q02問17、06章Q03問9

// ここから下に書く
