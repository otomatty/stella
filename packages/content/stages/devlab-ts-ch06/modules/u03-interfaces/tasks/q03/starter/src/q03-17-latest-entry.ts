// 問17 interface LogEntry（message: string、at: number）と、
// 関数 latestEntry(entries: readonly LogEntry[]): LogEntry | undefined（at がいちばん大きいもの）を書く
//     例: latestEntry([{ message: "a", at: 1 }, { message: "b", at: 3 }]) → { message: "b", at: 3 }
// 型は interface で宣言してください。
// 引数と戻り値には型注釈を付けてください。
// ここに LogEntry と latestEntry を書く
// 時刻が等しければ先に現れた記録を優先します。
//
// 追加する関数も同じファイルから export します。
// printLatest(entries: readonly LogEntry[], until: number, write: (s: string) => void): boolean
// 指定時刻以前の最新1件を latestEntry で探します。あれば「時刻: 内容」の形で1回書き出して true、
// なければ書き出さず false を返します。
//
// 復習 問4、問11、問16、06章Q01問16、06章Q02問15
