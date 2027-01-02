// 問題
// 秒数を整えて記録する関数を4つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. clamp
//   引数: value（number）
//   引数: min（number）※ 下限
//   引数: max（number）※ 上限
//   戻り値: number
//     min が max より大きい → Error を投げる（メッセージは自由）
//     value が min 未満 → min
//     value が max を超える → max
//     それ以外 → value をそのまま
//   条件: 上から順に確かめる
//   例: clamp(15, 0, 10) → 10
//   例: clamp(5, 10, 0) → Error を投げる
//
// 2. logLine
//   引数: lines（string[]）※ 記録済みの行
//   引数: level（"info" | "warn" | "error"）※ 記録の種類
//   引数: message（string）※ 記録する文
//   戻り値: void
//     lines の配列そのものの末尾に "[INFO] 起動しました" の形で1行足す
//   条件:
//     - 戻り値の型を void と明記する
//     - level を大文字にして [ ] で囲み、半角スペースの後ろに message を置く
//   例:
//     const lines: string[] = [];
//     logLine(lines, "info", "起動しました");
//     logLine(lines, "error", "失敗しました");
//     lines → ["[INFO] 起動しました", "[ERROR] 失敗しました"]
//
// 3. formatDuration
//   引数: seconds（number）※ 秒数
//   戻り値: string
//     0秒 → "0秒"
//     それ以外 → "1時間2分3秒" の形で、時間・分・秒の順につないだ文字列
//   条件: 値が 0 の単位は省く
//   例: formatDuration(3723) → "1時間2分3秒"
//   例: formatDuration(3605) → "1時間5秒"
//
// 4. recordDurations
//   引数: lines（string[]）※ 追加先の記録
//   引数: values（readonly number[]）※ 整数の秒数。負の数も含む
//   引数: max（number）※ 秒数の上限。0以上の整数
//   戻り値: number
//     補正した秒数の合計。values が空なら 0
//   条件:
//     - 入力順に clamp で0〜maxに収め、formatDuration で表示を作る
//     - 秒数が変われば "warn"、同じなら "info" で logLine に渡す
//     - lines の配列そのものに追記する。values が空なら追記しない
//   例:
//     const lines = ["先"];
//     recordDurations(lines, [-1, 60, 100], 60) → 120
//     lines → ["先", "[WARN] 0秒", "[INFO] 1分", "[WARN] 1分"]
//
// 復習 問10、問13、問18、04章Q05問19、05章Q01問12

export function clamp() {}

export function logLine() {}

export function formatDuration() {}
