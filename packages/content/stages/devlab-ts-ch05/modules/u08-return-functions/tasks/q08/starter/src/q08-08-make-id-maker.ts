// 問8 連番付きの ID を発行する関数を作る
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// makeIdMaker
//   引数: prefix（string）※ ID の先頭に付ける文字列
//   戻り値: () => string
//     prefix と、1から始まる連番をつないで返す関数
//   条件:
//     - 連番は外側の関数の変数に置き、呼ばれるたびに進める
//     - 同じ prefix でも、作った関数ごとに連番を分ける
//   例:
//     const a = makeIdMaker("u");
//     const b = makeIdMaker("u");
//     [a(), a(), b(), a()] → ["u1", "u2", "u1", "u3"]
//
// 復習 問3、問5、05章Q03問7

export function makeIdMaker() {}
