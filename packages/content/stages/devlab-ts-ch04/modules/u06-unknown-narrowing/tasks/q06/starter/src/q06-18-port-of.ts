// 問18 JSON から有効なポート番号を選ぶ
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. portOf
//   引数: config（unknown）※ 設定の候補
//   戻り値: number
//     null 以外のオブジェクトで port が数値 → port
//     それ以外 → 3000
//   条件: port の有無は in で確かめる
//   例: portOf({ port: "8080" }) → 3000
//
// 2. jsonPort
//   引数: text（string）
//   戻り値: number | null
//     JSON として読めない → null
//     JSON として読め、portOf の結果が 1〜65535 の整数 → その数値
//     JSON として読めるが、portOf の結果が範囲外か整数でない → null
//   条件: 読み取った値を portOf に渡し、数値の port がなければ既定値 3000 を使う
//   例: jsonPort("null") → 3000
//   例: jsonPort('{"port":0}') → null
//
// 復習 問12、問13、問15、04章Q01問5、04章Q05問16

export function portOf() {}
