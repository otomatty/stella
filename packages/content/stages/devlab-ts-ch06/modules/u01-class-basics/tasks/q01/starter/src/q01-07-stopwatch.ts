// 問7 経過時間を分と秒で表示するストップウォッチを作る
// クラスを1つ書く。export し、フィールド・引数・戻り値に型注釈を付ける。
//
// クラス Stopwatch
//   フィールド: seconds（number）※ 経過した秒数。始めは 0
//
// メソッド tick
//   引数: なし
//   戻り値: void
//     seconds を1増やす
//
// メソッド text
//   引数: なし
//   戻り値: string
//     経過時間を "00:05" の形にした文字列
//   条件: 分と秒は1桁なら先頭に 0 を付け、コロンでつなぐ
//   例:
//     const w = new Stopwatch();
//     w.text() → "00:00"
//     for (let i = 0; i < 60; i++) w.tick();
//     w.text() → "01:00"
//
// 復習 問4、問5、04章Q03問6

export class Stopwatch {}
