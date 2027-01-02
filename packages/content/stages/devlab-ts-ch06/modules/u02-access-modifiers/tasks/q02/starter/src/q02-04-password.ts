// 問4 パスワードを隠して保存し、照合と伏せ字の表示を行う
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Password
//   コンストラクタの引数: raw（string）※ private readonly のフィールド raw に入れる
//
// メソッド check
//   引数: input（string）
//   戻り値: boolean
//     input が raw と同じ → true
//     それ以外 → false
//   例: new Password("abcd").check("abcd") → true
//
// メソッド masked
//   引数: なし
//   戻り値: string
//     raw と同じ文字数だけ "*" を並べた文字列。raw が空なら ""
//   例: new Password("あい").masked() → "**"
//
// 復習 問2、問3、06章Q01問5

export class Password {}
