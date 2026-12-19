// 問7 ステータスコード 200、404、500 のどれかを受け取り、200 なら true を返す
//     例: isSuccess(404) → false
// 引数には、決まった値のリテラル型を | でつないで型注釈を書いてください。
//
// 追加する関数も同じファイルから export します。
// requestLabel(code: 200 | 404 | 500, retry: boolean): "表示" | "再試行" | "終了"
// isSuccess が true なら「表示」。失敗時は500で再試行が許可された場合だけ「再試行」、ほかは「終了」です。
// 例　requestLabel(500,true) → "再試行"
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習　問1、問4、01章Q06問9

export function isSuccess() {}
