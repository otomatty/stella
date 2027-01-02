// 問18 名札に頭文字を表示する
// 次の関数を function で宣言する。
// 引数と戻り値に型注釈を付ける。
//
// nameBadge
//   引数: name（string）※ 英字の名前。1文字以上
//   引数: width（number）※ 名札の幅。1以上の整数
//   引数: guest（boolean）※ 来客なら true
//   戻り値: string
//     guest が true → "客S--" の形
//     guest が false → "S--" の形
//   条件:
//     - 名前の先頭1文字を大文字にする
//     - 右に "-" を足し、頭文字と合わせて width 文字にする
//     - width が1なら "-" は付けない
//     - "客" は幅に含めない
//   例: nameBadge("sora", 3, true) → "客S--"
//   例: nameBadge("Ann", 1, false) → "A"
//   （図は Web の問題ページにあります）
//
// 復習 問4、問10、問13、01章Q01問7

export function nameBadge() {}
