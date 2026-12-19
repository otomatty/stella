// 問16 Promise.race で、いちばん早く確定した結果を返す
//     例: fastest([遅い Promise, 速い Promise]) → 速いほうの値で解決する
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。
// いちばん早い結果が失敗なら、同じ理由で失敗します。
//
// 追加する関数も同じファイルから export します。
// firstOr(promises: Promise<string>[], fallback: string, log: string[]): Promise<string>
// 空の配列と最初の結果が失敗の場合は代替値を返します。成功時は fastest で得た値の前後の空白を除き、
// 全経路で最後に「終了」を記録します。
// 関数は function で宣言します。この問全体で async と await は使いません。
//
// 復習　問1、問7、問12、04章Q05問19、07章Q06問18

export function fastest() {}
