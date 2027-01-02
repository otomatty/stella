// 問10 値がいちばん大きいキーを返す
// 次の関数を書く。引数と戻り値に型注釈を付ける。
//
// topKey
//   引数: record（{ [key: string]: number }）
//   戻り値: string | undefined
//     空の表 → undefined
//     それ以外 → 値がいちばん大きいキー
//   条件:
//     - キーと値は Object.entries で取り出す
//     - 最大の値が同じなら、先に出たキーを返す
//     - 負の値や -Infinity も比べる
//   例: topKey({ a: 1, b: 3, c: 2 }) → "b"
//   例: topKey({ a: -Infinity, b: -Infinity }) → "a"
//   （図は Web の問題ページにあります）
//
// 復習 問5、問9、02章Q07問18

export function topKey() {}
