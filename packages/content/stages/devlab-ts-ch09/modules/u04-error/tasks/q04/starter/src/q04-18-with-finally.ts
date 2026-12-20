// 問18 fn() の値を返す。fn が例外を投げても投げなくても、最後に log に "終了" を足す（finally）。
// 例外はそのまま外に投げる
//     例: withFinally(() => 1, log) → 1。log は ["終了"]
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// runLogged(keys: readonly string[], fn: (key: string) => number, log: string[]): Map<string, number>
// 重複を除いた初出順に「開始 キー」を記録し、withFinally で各処理を呼びます。
// 成功の戻り値を Map にします。最初の失敗でもその回の「終了」を残して同じ例外を投げ直し、そこで止めます。
//
// 復習 問15、問16、問17、08章Q04問19、09章Q01問7、09章Q02問8

export function withFinally() {}
