// 問13 message を持つ新しい Error を作って返す。元の error は { cause: error } で持たせる
//     例: wrapError(元のエラー, "保存できません").cause → 元のエラー
// 引数と戻り値に型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// withLabels(reason: unknown, labels: readonly string[]): unknown
// labels の先頭から順に wrapError で包みます。最後の文言が一番外側になります。空なら元の値をそのまま返します。
//
// 復習 問1、問6、問11、04章Q05問10、08章Q04問5

export function wrapError() {}
