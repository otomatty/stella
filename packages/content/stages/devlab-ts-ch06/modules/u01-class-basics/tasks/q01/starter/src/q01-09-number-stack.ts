// 問9 最後に積んだ数から取り出せるクラスを作る
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス NumberStack
//   フィールド: items（number[]）※ 始めは []。スタックごとに持つ
//
// メソッド push
//   引数: n（number）
//   戻り値: void
//     items の末尾に n を足す
//
// メソッド pop
//   引数: なし
//   戻り値: number | undefined
//     空 → undefined
//     それ以外 → 最後に積んだ数を取り除いて返す
//
// メソッド size
//   引数: なし
//   戻り値: number
//     今積んである数の件数
//   例:
//     const s = new NumberStack();
//     s.push(0);
//     s.push(2);
//     s.pop() → 2
//     s.size() → 1
//     s.pop() → 0
//     s.pop() → undefined
//
// 復習 問4、問7、02章Q08問15

export class NumberStack {}
