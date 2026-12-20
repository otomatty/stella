// 問20 重要度の高い方を返す（debug < info < warn < error）。同じなら a
//     例: moreSevere("info", "error") → "error"
// 引数と戻り値に型注釈を付けます。
// 問9をもとに、assertNever(value: never): never と levelRank(level: LogLevel): number も export します。
// assertNever は Error を投げます。levelRank は debug、info、warn、error を順に0、1、2、3に変換します。
// moreSevere から使ってください。
//
// 追加する関数も同じファイルから export します。
// worstLog(entries: readonly unknown[]): { level: LogLevel; index: number } | null
// 入力を順番に調べ、文字列以外を飛ばします。文字列は前後の空白を除いて小文字に直し、
// LogLevel の候補以外なら「不明なレベル」の Error。
// moreSevere を使って最も重いレベルと元の位置（0始まり）を返します。同じなら先頭、候補なしなら null。
// error の後も入力を検査します。
// 例 worstLog([null," info ","WARN","warn"]) → {level:"warn",index:2}
// levelRank は function で宣言し、switch の default で判定対象の変数をそのまま assertNever に渡してください。
//
// 復習 問11、問12、問17、04章Q02問20、04章Q03問4、04章Q05問3、04章Q06問1

export type LogLevel = "debug" | "info" | "warn" | "error";

export function moreSevere() {}
