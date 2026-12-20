// 問17 fns を順番にすべて呼び、投げられたエラーの message を集めた配列を返す（Error でなければ "不明なエラー"）
//     例: collectErrors([成功する関数, Error("a") を投げる関数]) → ["a"]
// 引数と戻り値に型注釈を付けます。
// エラーの種類は instanceof で見分けます。
//
// 追加する関数も同じファイルから export します。
// failureGroups(groups: ReadonlyMap<string, (() => void)[]>): Map<string, string[]>
// 各グループ内の処理を collectErrors で実行します。失敗のあったグループだけを残し、
// メッセージの重複を初出順に除きます。
//
// 復習 問6、問15、問16、08章Q01問19、09章Q01問11、09章Q02問2

export function collectErrors() {}
