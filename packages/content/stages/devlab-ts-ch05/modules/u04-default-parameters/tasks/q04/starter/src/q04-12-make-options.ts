// 問12 サイズと色を一つのデータにまとめる
// 次の関数を function で書く。必須の引数と戻り値に型注釈を付ける。
//
// makeOptions
//   引数: size（string）※ サイズ。省略すると "M"
//   引数: color（string）※ 色。省略すると "black"
//   戻り値: { size: string; color: string }
//     size → サイズ
//     color → 色
//   条件:
//     - 省略時の値は size = "M" のように引数に書き、型注釈は付けない
//     - 省略した引数だけに既定値を使う。空文字はそのまま入れる
//   例: makeOptions() → { size: "M", color: "black" }
//   例: makeOptions(undefined, "red") → { size: "M", color: "red" }
//
// 復習 問1、問4、問6、05章Q03問10

export function makeOptions() {}
