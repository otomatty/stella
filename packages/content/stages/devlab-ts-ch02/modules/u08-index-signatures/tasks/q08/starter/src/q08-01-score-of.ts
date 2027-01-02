// 問1 scores から name の点数を返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// scoreOf
//   引数: scores（{ [name: string]: number }）
//   引数: name（string）
//   戻り値: number
//     name が登録されている → その点数
//     name が登録されていない → 0
//   条件: toString・constructor・__proto__ も、表に登録したときだけ使う
//   補足:
//     - 登録の確認には Object.hasOwn が使える
//     - 登録を確認したあと、undefined は ?? で補える
//   例: scoreOf({ 山田: 80 }, "山田") → 80
//   例: scoreOf({}, "toString") → 0
//   （図は Web の問題ページにあります）

export function scoreOf() {}
