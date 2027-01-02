// 問6 1ページの件数を補い、必要なページ数を求める
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. perPageOf
//   引数: options（{ perPage?: number }）※ perPage は1ページの件数
//   戻り値: number
//     perPage が数値（0も含む） → そのまま返す
//     perPage が undefined → 20
//   条件: 元の設定を変えない
//   補足: ?? が使える
//   例: perPageOf({}) → 20
//   例: perPageOf({ perPage: 0 }) → 0
//
// 2. pageCount
//   引数: total（number）※ 全体の件数。0以上の整数
//   引数: settings（{ perPage?: number }）※ perPage は1ページの件数
//   戻り値: number
//     全体か1ページの件数が0 → 0
//     それ以外 → 全体の件数を1ページの件数で割り、小数点以下を切り上げた値
//   条件:
//     - 1ページの件数は perPageOf で求める
//     - 元の設定を変えない
//   例: pageCount(21, {}) → 2
//   例: pageCount(5, { perPage: 0 }) → 0
//   （図は Web の問題ページにあります）
//
// 復習 問4、問5、02章Q01問9

export function perPageOf() {}
