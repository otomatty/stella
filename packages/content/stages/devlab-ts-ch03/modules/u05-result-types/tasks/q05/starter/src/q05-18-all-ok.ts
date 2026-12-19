// 問18 すべて成功なら true。空の配列も true
//     例: allOk([成功, 失敗]) → false
// 引数と戻り値に型注釈を付ける。
// 定義済みの Result 型を使う。
// ok で成功か失敗かを見分ける。
//
// 追加する関数も同じファイルから export します。
// batchStatus(results: readonly Result[]): "空" | "完了" | "一部失敗" | "全件失敗"
// 空を先に区別し、残りは allOk と成功が1つでもあるかで分類します。
// 例　batchStatus([]) → "空"
//
// 復習　問11、問13、問17、03章Q02問17、03章Q03問11

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function allOk() {}
