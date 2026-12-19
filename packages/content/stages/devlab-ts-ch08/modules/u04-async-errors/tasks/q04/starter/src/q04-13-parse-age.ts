// 問13 task（文字列で解決する）を待ち、0 以上の整数に変換して返す。
// そうでなければ `年齢が正しくありません: 文字列` の Error を投げる
//     例: parseAge(() => Promise.resolve("20")) → 20 で解決する
// async と await を使ってください。
// 空文字と空白だけの文字列は無効です。
//
// 追加する関数も同じファイルから export します。
// async function collectAges(tasks: readonly (() => Promise<string>)[]): Promise<{ ages: number[];
// invalid: number[] }>
// parseAge で1件ずつ処理し、0歳も含む妥当な年齢と、取得または変換に失敗した位置を0始まりで記録します。
// parseAge は async function で宣言します。
//
// 復習　問5、問7、問9、08章Q01問9、08章Q02問15

export function parseAge() {}
