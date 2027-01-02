// 問17 時刻を表示用の文字列にする
// 関数を2つ書く。どちらも export する。
// 引数と戻り値に型注釈を付ける。
//
// 1. clockText
//   引数: hour（number）※ 時
//   引数: minute（number）※ 分
//   戻り値: string
//     時と分を ":" でつないだ "09:05" の形
//   条件: 時と分は、1桁なら前に "0" を付けて2桁にする
//   補足: padStart が使える
//   例: clockText(9, 5) → "09:05"
//   例: clockText(0, 0) → "00:00"
//
// 2. meetingLabel
//   引数: title（string）※ 件名
//   引数: hour（number）※ 時
//   引数: minute（number）※ 分
//   戻り値: string
//     時が0〜23、分が0〜59の整数 → "09:05 朝会" の形
//     それ以外（小数、NaN、Infinity も含む） → "時刻エラー"
//   条件:
//     - clockText の結果と件名を半角スペース1つでつなぐ
//     - 件名の前後の空白を除き、空になったら "無題" を使う
//   例: meetingLabel(" 朝会 ", 9, 5) → "09:05 朝会"
//   例: meetingLabel("朝会", 24, 0) → "時刻エラー"
//
// 復習 問8、問9、問13、01章Q01問20、01章Q04問15

export function clockText() {}
