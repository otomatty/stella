// 問12 finally で、成功しても失敗しても log に "done" を足す。結果は promise と同じにする
//     例: logDone(Promise.resolve(3), log) → 3 で解決し、log に "done" が足される
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。
//
// 追加する関数も同じファイルから export します。
// checkedDouble(p: Promise<number>, log: string[]): Promise<number>
// 負なら Error("負の値")、それ以外なら2倍にします。
// 入力の失敗も含め失敗時は「失敗」を記録して元の理由で失敗し、最後は logDone で「done」を1度追加します。
// 関数は function で宣言します。この問全体で async と await は使いません。
//
// 復習　問5、問10、問11、04章Q05問19、05章Q07問2

export function logDone() {}
