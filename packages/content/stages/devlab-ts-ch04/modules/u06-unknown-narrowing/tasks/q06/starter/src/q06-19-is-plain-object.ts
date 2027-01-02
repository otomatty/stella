// 問19 オブジェクトから有効なポート番号を集計する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. isPlainObject
//   引数: value（unknown）
//   戻り値: boolean
//     オブジェクトで null と配列のどちらでもない → true
//     それ以外 → false
//   条件: 配列かどうかは Array.isArray で確かめる
//   例: isPlainObject({}) → true
//   例: isPlainObject([]) → false
//
// 2. sumPorts
//   引数: values（readonly unknown[]）
//   戻り値: number
//     1〜65535 の整数に当てはまる port の合計。対象がなければ 0
//   条件:
//     - isPlainObject が true の行だけを対象にする
//     - port がない行と、port が文字列の行は除く
//     - port が付いた配列も除く
//   例: sumPorts([Object.assign([1], { port: 123 }), { port: 80 }]) → 80
//
// 復習 問2、問14、問18、04章Q03問1、04章Q05問16

export function isPlainObject() {}
