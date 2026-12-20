// 問6 { perPage? } の perPage を返す。なければ 20
//     例: perPageOf({}) → 20
// 引数と戻り値には型注釈を付けます。
// 値が省略されている場合は、?? で補えます。
//
// 追加する関数も同じファイルから export します。
// pageCount(total: number, settings: { perPage?: number }): number
// 件数 total を perPageOf の結果で割り、ページ数を切り上げます。
// 件数が0、または1ページの件数が0なら0ページです。件数は0以上の整数です。設定は変更しません。
// 例 pageCount(21,{}) → 2
//
// 復習 問4、問5、02章Q01問9

export function perPageOf() {}
