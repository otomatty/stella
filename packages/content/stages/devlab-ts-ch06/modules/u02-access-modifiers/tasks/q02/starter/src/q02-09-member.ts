// 問9 名前を読み取り専用にし、会員ごとのログイン回数を数える
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Member
//   コンストラクタの引数: name（string）※ readonly のフィールド name に入れる
//   フィールド: private ログイン回数（number）※ 始めは 0。名前は自由
//
// メソッド login
//   引数: なし
//   戻り値: number
//     ログイン回数を1増やし、増やした後の回数を返す
//   条件: 同じ名前でも、回数は会員のインスタンスごとに数える
//   例:
//     const m = new Member("山田");
//     m.login() → 1
//     m.login() → 2
//     new Member("山田").login() → 1
//
// 復習 問3、問6、06章Q01問4

export class Member {}
