// 問2 秘密の文字列をクラスの中にしまい、入力と照合する
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Secret
//   コンストラクタの引数: value（string）※ private readonly のフィールド value に入れる
//
// メソッド matches
//   引数: guess（string）※ 照合する文字列
//   戻り値: boolean
//     guess が value と同じ → true
//     それ以外 → false
//   例: new Secret("abc").matches("abc") → true
//   例: new Secret("").matches(" ") → false
//
// 復習 問1、06章Q01問1

export class Secret {}
