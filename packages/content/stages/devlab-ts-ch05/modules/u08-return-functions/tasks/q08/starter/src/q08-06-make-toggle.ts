// 問6 真偽値を交互に切り替える関数を作る
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// makeToggle
//   引数: initial（boolean）※ 切り替える前の最初の値
//   戻り値: () => boolean
//     呼ぶたびに今の真偽値を反転し、反転した後の値を返す関数
//   条件: 外側の関数の変数を読み書きし、作った関数ごとに値を分ける
//   例:
//     const a = makeToggle(false);
//     const b = makeToggle(true);
//     [a(), b(), a(), a(), b()] → [true, false, false, true, true]
//
// 復習 問4、問5、05章Q02問7

export function makeToggle() {}
