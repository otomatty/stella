// 問8 範囲の始まりと終わりを読み取る
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// parseRange
//   引数: text（string）※ "3-7" のように始まりと終わりを "-" でつないだ文字列
//   戻り値: [number, number]
//     2項目が有限の数で始まりが終わり以下 → [始まり, 終わり]
//     形式や範囲が不正 → "範囲ではありません: <text>" の Error を投げる
//   条件:
//     - split で区切る。空の項目や空白だけの項目は不可
//     - Number で変換し、Number.isFinite で有限か確かめる
//     - <text> には元の text を入れる
//   例: parseRange("3-3") → [3, 3]
//   例: parseRange("1-") → Error "範囲ではありません: 1-" を投げる
//
// 復習 問2、問5、04章Q01問11

export function parseRange() {}
