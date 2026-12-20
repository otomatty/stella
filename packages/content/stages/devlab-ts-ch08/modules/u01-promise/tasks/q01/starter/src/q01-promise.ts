// 問題
// 次の関数を書いてください。このファイルでは async と await を使わず、
// new Promise、then・catch・finally、Promise.all・Promise.race などで書くこと（async/await は q02 で扱う）。
// 型変数（07章）を使うものは、引数の Promise の中身の型に合わせて戻り値の型が変わるようにする。
//
// 1. delay(ms)
//    ms ミリ秒たったら解決する Promise<void> を返す（new Promise と setTimeout）
//
// 2. timeout(promise, ms)
//    promise が ms ミリ秒以内に解決したら、その値で解決する。
//    間に合わなければ "タイムアウトしました" の Error で失敗する（Promise.race）
//
// 3. withLoading(promise, setLoading)
//    最初に setLoading(true) を呼び、promise が成功しても失敗しても、終わったら setLoading(false) を呼ぶ。
//    戻り値は promise と同じ結果（成功ならその値、失敗ならその失敗）になる Promise
//
// 4. orDefault(promise, fallback)
//    promise が成功したらその値、失敗したら fallback で解決する Promise を返す
//
// 5. sumAll(promises)
//    数値の Promise の配列を受け取り、すべて解決したら合計で解決する Promise<number> を返す。
//    1つでも失敗したら、その失敗をそのまま返す
//
// 追加する関数も同じファイルから export します。
// sumBefore(promises: readonly Promise<number>[], ms: number,
//   setLoading: (busy: boolean) => void): Promise<number>
// 個々の値に timeout を設定し、失敗や時間切れのものだけ orDefault で0にします。
// sumAll で合計し、全体を withLoading で1度だけ囲みます。
// timeout は先に入力の Promise が決まったとき、成功・失敗どちらも clearTimeout で残りのタイマーを止めます。
// 関数は function で宣言します。この問全体で async と await は使いません。
//
// 復習 問4、問14、問16、07章Q06問18、07章Q08問3

export function delay() {}

export function timeout() {}

export function withLoading() {}

export function orDefault() {}

export function sumAll() {}
