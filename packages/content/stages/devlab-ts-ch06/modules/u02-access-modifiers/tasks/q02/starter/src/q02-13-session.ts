// 問13 ログインしているときだけ処理を実行する
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Session
//   フィールド: private トークン（string | null）※ 始めは null。名前は自由
//
// メソッド login
//   引数: token（string）
//   戻り値: void
//     token をトークンのフィールドに入れる
//
// メソッド logout
//   引数: なし
//   戻り値: void
//     トークンを null にする
//
// メソッド isLoggedIn
//   引数: なし
//   戻り値: boolean
//     トークンが文字列なら true、null なら false。空文字もログイン中とする
//
// メソッド run
//   引数: action（() => string）※ ログイン中だけ1回呼ぶ関数
//   戻り値: string | undefined
//     ログイン中 → action の結果
//     ログインしていない → action を呼ばず undefined
//   例:
//     const s = new Session();
//     s.run(() => "実行") → undefined
//     s.login("");
//     s.isLoggedIn() → true
//     s.run(() => "実行") → "実行"
//     s.logout();
//     s.isLoggedIn() → false
//
// 復習 問3、問8、問9、05章Q07問4、06章Q01問16

export class Session {}
