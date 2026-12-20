// 問20 秒を「時:分:秒」の形（それぞれ2桁）にする
// 入力: seconds（0 以上の整数の秒。99 時間以内）
// 出力: 「時:分:秒」の形の文字列（string）。時・分・秒はそれぞれ 2 桁になるよう、足りない桁は 0 で埋める
// 例:
//   secondsToClock(3723) → "01:02:03"
//   secondsToClock(59) → "00:00:59"
//   secondsToClock(36000) → "10:00:00"
// 条件: 時・分・秒はそれぞれ const の変数に入れ、書き換えずに使う。
// 経過時間も確かめます。同じファイルの末尾に、次の関数も書いてください。
// export function elapsedClock(start: number, end: number): string { }
// start と end は午前0時からの秒数です（0〜86399）。同じ時刻なら経過時間は0秒、
// end の方が小さければ翌日です。経過秒数を求め、先ほど書いた secondsToClock で表示します。
// 例 elapsedClock(86370, 45) → "00:01:15"
//
// 復習 問3、問11、問15

export function secondsToClock(seconds: number): string {
  // ここに書く
}
