// 問14 配列の要素を繰り返し順に返す関数を作る
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// makeCycler
//   引数: items（readonly string[]）
//   戻り値: () => string
//     空の配列 → makeCycler を呼んだ時点で Error を投げる（メッセージは自由）
//     それ以外 → 呼ぶたびに先頭から順に1件返し、末尾の次は先頭に戻る関数
//   条件: 次に返す位置は外側の関数の変数に置き、作った関数ごとに分ける
//   例:
//     const a = makeCycler(["a", "b"]);
//     const b = makeCycler(["c"]);
//     [a(), b(), a(), b(), a()] → ["a", "c", "b", "c", "a"]
//   例: makeCycler([]) → Error を投げる
//
// 復習 問4、問6、問8、05章Q04問10

export function makeCycler() {}
