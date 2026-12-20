// 問8 Error を継承したクラス TimeoutError を書く。constructor(ms) で、ms（数値）を readonly で持つ。
// message は `${ms}ミリ秒でタイムアウトしました`、name は "TimeoutError"
//
// 入力: constructor の引数 ms（数値）
// 出力: Error を継承したクラス TimeoutError。ms（数値）を読み取り専用のプロパティとして持ち、
// message は "<ms>ミリ秒でタイムアウトしました"、name は "TimeoutError"
// 例:
//   new TimeoutError(500).ms → 500
//   new TimeoutError(500).message → "500ミリ秒でタイムアウトしました"
//   new TimeoutError(500).name → "TimeoutError"
// 条件:
//   - Error を継承する（extends Error）
//   - ms は readonly で持つ
//   - constructor の引数に型注釈を付ける
//   - any は使わない
//
// 復習 問3、問7、06章Q04問3、08章Q04問12

export class TimeoutError {}
