// 問19 Promise.allSettled で、失敗の理由の message の配列を返す。理由が Error でなければ "不明なエラー"
//     例: rejectedMessages([成功, Error("x") で失敗]) → ["x"] で解決する
// async と await を使わずに書いてください。
// 引数と戻り値に型注釈を付け、Promise の中身の型まで書いてください。
//
// 追加する関数も同じファイルから export します。
// errorSummary(promises: Promise<unknown>[]): Promise<{ message: string; count: number }[]>
// rejectedMessages の結果を、同じ文言ごとに初出順でまとめます。成功分は含めません。
// 関数は function で宣言します。この問全体で async と await は使いません。
//
// 復習　問11、問12、問18、07章Q05問4、07章Q07問19、07章Q08問2

export function rejectedMessages() {}
