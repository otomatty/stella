// 問4 20歳以上なら true を返す
// 引数と戻り値の any を具体的な型に直す。
// エディターが知らせる誤りがあれば直す。
//
// isAdult
//   引数: age（number）※ 年齢
//   戻り値: boolean
//     20歳以上 → true
//     20歳未満 → false
//   例: isAdult(20) → true
//   例: isAdult(19) → false
//
// 復習 問1、01章Q02問3

export function isAdult(age: any): any {
  return age >= 20;
}
