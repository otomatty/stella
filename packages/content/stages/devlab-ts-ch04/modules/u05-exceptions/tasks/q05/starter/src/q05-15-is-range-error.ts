// 問15 RangeError なら true
//     例: isRangeError(new RangeError("x")) → true
// 引数と戻り値に型注釈を付けます。
// instanceof RangeError で判定します。
//
// 追加する関数も同じファイルから export します。
// errorKind(error: unknown): "範囲" | "型" | "構文" | "その他"
// isRangeError で範囲の例外を識別し、TypeError なら型、SyntaxError なら構文、残りはその他に分類します。
// 例 errorKind(new RangeError()) → "範囲"
//
// 最後に追加する関数も同じファイルから export します。
// firstKnownError(errors: readonly unknown[]): { index: number; kind: "範囲" | "型" | "構文" } | null
// errorKind が「その他」になる値を飛ばし、最初に分かる例外の添字（0から）と種類を返します。
// 見つからなければ null です。
// 例 firstKnownError([new Error(),1,new TypeError(),new SyntaxError()]) → {index:2,kind:"型"}
//
// 復習 問5、問10、問11、03章Q04問2、04章Q01問5

export function isRangeError() {}
