// 問16 ファイル名から拡張子を取り出し、プレビューできるか調べる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. extension
//   引数: fileName（string）※ ファイル名
//   戻り値: string
//     "." がある → 最後の "." より後ろの文字列
//     "." がない → ""
//   補足: lastIndexOf と slice が使える
//   例: extension("photo.jpeg") → "jpeg"
//   例: extension("README") → ""
//   （図は Web の問題ページにあります）
//
// 2. isPreview
//   引数: fileName（string）※ ファイル名
//   戻り値: boolean
//     最後の "." の前に1文字以上あり、拡張子が "png" か "jpg" → true
//     それ以外 → false
//   条件:
//     - 前後の空白を除いたファイル名を使う
//     - 拡張子は extension で取り出す
//     - 拡張子の大文字と小文字は区別しない
//   例: isPreview(" logo.v2.PNG ") → true
//   例: isPreview(".jpg") → false
//
// 復習 問3、問9、問11、01章Q02問13

export function extension() {}
