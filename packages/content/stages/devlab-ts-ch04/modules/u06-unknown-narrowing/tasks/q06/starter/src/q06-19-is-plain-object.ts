// 問19 null でも配列でもないオブジェクトなら true
//     例: isPlainObject({}) → true
// 引数と戻り値に型注釈を付けます。
// 配列かどうかは Array.isArray で確かめます。
//
// 追加する関数も同じファイルから export します。
// sumPorts(values: readonly unknown[]): number
// isPlainObject に合い、かつ port が1〜65535の整数の行だけを合計します。配列や文字列の数値は除外します。
// 例　sumPorts([{port:80},null,[],{port:"20"},{port:1},{port:65536}]) → 81
//
// 復習　問2、問14、問18、04章Q03問1、04章Q05問16

export function isPlainObject() {}
