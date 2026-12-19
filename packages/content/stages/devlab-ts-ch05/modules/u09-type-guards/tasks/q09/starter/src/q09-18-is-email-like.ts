// 問18 【型と値の条件】文字列の判定と @ の検査を分ける
// 次の3つの関数を export してください。any は使いません。
// 1. isText(value: unknown): value is string は文字列のときだけ true。
// 2. isEmailLike(value: unknown): boolean は isText が true で、文字列に @ を含めば true。
// これは形式の一部分だけの検査です。
// 3. addresses(values: readonly unknown[]): string[] は両方の条件を満たす文字列の前後の空白を取り、
// 重複を除いて最初の順で返します。
// 例　addresses([" a@b ", 1, "a@b", "abc"]) → ["a@b"]
// @ がない文字列が false の側に残るので、2の戻り値は型述語にしないでください。
//
// 復習　問11、問14、問17、05章Q01問17、05章Q05問20、05章Q07問2

export function isEmailLike() {}
