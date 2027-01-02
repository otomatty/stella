// 問17 指定した時刻までの最新の記録を書き出す
// インターフェースを1つ、関数を2つ書く。すべて export し、引数と戻り値に型注釈を付ける。
//
// 1. インターフェース LogEntry
//   プロパティ: message（string）
//   プロパティ: at（number）※ 記録した時刻
//
// 2. latestEntry
//   引数: entries（readonly LogEntry[]）
//   戻り値: LogEntry | undefined
//     記録がある → at がいちばん大きい記録
//     記録がない → undefined
//   条件: 時刻が同じなら、先に出た記録を選ぶ
//   例: latestEntry([{ message: "a", at: 1 }]) → { message: "a", at: 1 }
//
// 3. printLatest
//   引数: entries（readonly LogEntry[]）
//   引数: until（number）※ この時刻とそれ以前が対象
//   引数: write（(s: string) => void）※ 文字列を書き出す関数
//   戻り値: boolean
//     対象の記録がある → "2: a" の形（時刻、コロン、空白、内容）で1回書き出して true
//     対象の記録がない → 書き出さず false
//   条件: until 以下の記録の中から latestEntry で選ぶ
//   例:
//     const lines: string[] = [];
//     const write = (s: string): void => { lines.push(s); };
//     const entries = [{ at: 2, message: "a" }, { at: 3, message: "b" }];
//     printLatest(entries, 2, write) → true
//     lines → ["2: a"]
//
// 復習 問4、問11、問16、06章Q01問16、06章Q02問15

// ここから下に書く
