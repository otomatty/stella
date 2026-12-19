// 問15 真偽値ならそのまま、文字列 "true" なら true、それ以外は false
//     例: toBool("true") → true
// 引数と戻り値に型注釈を付けます。
// typeof で値の型を確かめます。
//
// 追加する関数も同じファイルから export します。
// flag(record: unknown, fallback: boolean): boolean
// オブジェクトに enabled が存在する場合だけ toBool でその値を判定します。存在しなければ fallback。
// 値が null でもキーがあれば toBool の判定です。
// 例　flag({enabled:false},true) → false
//
// 復習　問5、問11、問12、03章Q03問11、04章Q01問7

export function toBool() {}
