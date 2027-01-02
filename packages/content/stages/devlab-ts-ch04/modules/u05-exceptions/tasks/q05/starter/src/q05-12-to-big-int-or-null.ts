// 問12 文字列を bigint に変えて合計する
// 関数を2つ書く。どちらも export し、引数と戻り値に型注釈を付ける。
//
// 1. toBigIntOrNull
//   引数: text（string）
//   戻り値: bigint | null
//     変換できる → BigInt(text) の結果
//     例外が出る → null
//   条件: BigInt(text) を try-catch で囲む
//   例: toBigIntOrNull("123") → 123n
//   例: toBigIntOrNull("1.5") → null
//
// 2. bigTotal
//   引数: inputs（readonly string[]）
//   戻り値: bigint | null
//     変換に成功した値がある → bigint での合計
//     成功した値がない → null
//   条件:
//     - 前後の空白を除き、空になる入力は飛ばす
//     - toBigIntOrNull で変換し、失敗は飛ばす。0n は成功に含める
//   例: bigTotal(["1", "?", "9007199254740993"]) → 9007199254740994n
//
// 復習 問5、問10、問11、03章Q03問13、04章Q03問1

export function toBigIntOrNull() {}
