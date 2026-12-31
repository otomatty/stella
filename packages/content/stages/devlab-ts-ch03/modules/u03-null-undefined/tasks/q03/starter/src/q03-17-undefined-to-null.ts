// 問17 電話番号の未設定を null にそろえる
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. undefinedToNull
//   引数: value（string | undefined）
//   戻り値: string | null
//     value が文字列 → value
//     value が undefined → null
//   条件: ?? を使う
//
// 2. phoneValues
//   引数: list（readonly { phone?: string | null }[]）※ 連絡先の配列
//   戻り値: (string | null)[]
//     phone が文字列 → 前後の空白を除いた文字列（空文字も残す）
//     phone が undefined か null → null
//   条件:
//     - 入力と同じ順・同じ件数で返す
//     - undefinedToNull を使う
//   例:
//     list: [{}, { phone: null }, { phone: " 03 " }, { phone: " " }]
//     結果: [null, null, "03", ""]
//
// 復習 問12、問14、問16、02章Q02問3、02章Q04問5

export function undefinedToNull() {}
