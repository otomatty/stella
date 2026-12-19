// 問17 { timeoutSeconds? } をミリ秒にして返す。なければ 30 秒とみなす
//     例: timeoutMs({ timeoutSeconds: 5 }) → 5000
// 引数と戻り値には型注釈を付けます。
// 値が省略されている場合は、?? で補えます。
//
// 追加する関数も同じファイルから export します。
// retryBudget(options: { readonly retries?: number; timeoutSeconds?: number }): number
// 再試行回数は省略なら2です。初回を含め全試行で待つ最長時間を timeoutMs からミリ秒で返します。
// 回数は0以上の整数、秒数は0以上の有限な数です。外れたら Error です。
// 例　retryBudget({}) → 90000
//
// 復習　問6、問12、問15、01章Q04問12、02章Q01問9

export function timeoutMs() {}
