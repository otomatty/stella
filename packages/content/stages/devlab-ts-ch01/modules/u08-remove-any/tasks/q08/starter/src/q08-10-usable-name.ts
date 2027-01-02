// 問10 ユーザー名の長さを判定する
// 引数と戻り値の any を具体的な型に直し、処理の誤りも直す。
// function で宣言する。
//
// usableName
//   引数: text（string）※ ユーザー名
//   引数: max（number）※ 文字数の上限
//   戻り値: boolean
//     文字数が1文字以上で max 以下 → true
//     文字数が0、または max を超える → false
//   条件: 前後の空白を除いて数える
//   例: usableName(" Ada ", 3) → true
//   例: usableName(" ", 3) → false
//
// 復習 問4、問7、01章Q05問9、01章Q06問19

export function usableName(text: any, max: any): any {
  return text.lenght <= max;
}
