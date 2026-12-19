// 問17 成功で value が min 未満なら「<min>未満です」の失敗にする。それ以外はそのまま返す
//     例: atLeast({ ok: true, value: 3 }, 5) → { ok: false, error: "5未満です" }
// 引数と戻り値に型注釈を付ける。
// 定義済みの Result 型を使う。
// ok で成功か失敗かを見分ける。
//
// 追加する関数も同じファイルから export します。
// firstBelow(items: readonly Result[], min: number): string | undefined
// 入力順に atLeast を適用し、元からの失敗または下限未満になった最初のエラー文を返します。
// なければ undefined です。
// 例　firstBelow([{ok:true,value:5},{ok:true,value:4},{ok:false,error:"x"}],5) → "5未満です"
//
// 復習　問10、問12、問15、03章Q01問14、03章Q04問16

export type Result = { ok: true; value: number } | { ok: false; error: string };

export function atLeast() {}
