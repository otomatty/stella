// 問15 設定の値から有効かどうかを判定する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. toBool
//   引数: value（unknown）
//   戻り値: boolean
//     真偽値 → value をそのまま返す
//     文字列 "true" → true
//     それ以外 → false
//   条件: typeof で値の型を確かめる
//   例: toBool("true") → true
//   例: toBool(1) → false
//
// 2. flag
//   引数: record（unknown）※ 設定の候補
//   引数: fallback（boolean）※ enabled がないときに使う値
//   戻り値: boolean
//     null 以外のオブジェクトに enabled がある → enabled を toBool で判定した結果
//     それ以外 → fallback
//   条件: enabled の値が null でも、プロパティがあれば判定する
//   例: flag({ enabled: null }, true) → false
//   例: flag(null, true) → true
//
// 復習 問5、問11、問12、03章Q03問11、04章Q01問7

export function toBool() {}
