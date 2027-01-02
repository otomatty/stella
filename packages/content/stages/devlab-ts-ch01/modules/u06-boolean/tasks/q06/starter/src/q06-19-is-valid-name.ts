// 問19 名前を登録できるか調べる
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. isValidName
//   引数: name（string）※ 名前
//   引数: max（number）※ 文字数の上限
//   戻り値: boolean
//     1文字以上 max 文字以下 → true
//     それ以外（空の文字列を含む） → false
//   補足: 判定式の結果は return の1行で返せる
//   例: isValidName("山田", 10) → true
//   例: isValidName("", 10) → false
//
// 2. canRegister
//   引数: name（string）※ 登録する名前
//   引数: reserved（string）※ 登録に使えない予約名
//   引数: max（number）※ 名前の文字数の上限
//   戻り値: boolean
//     下の条件をすべて満たす → true
//     それ以外 → false
//   条件:
//     - 前後の空白を除いた名前が isValidName で true と判定される（空か空白だけなら false）
//     - 前後の空白を除いた名前の先頭が半角の数字（0〜9）以外
//     - 前後の空白と英字の大小を無視して比べると、名前と予約名が違う
//   例: canRegister(" Ab1 ", "root", 3) → true
//   例: canRegister(" Admin ", "admin", 5) → false
//
// 復習 問8、問12、問13、01章Q05問9

export function isValidName() {}
