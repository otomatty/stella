// 問20 「width × height」の文字列を返す
//     例: sizeText(A4の紙) → "210 × 297"
// 引数と戻り値には型注釈を付けます。
//
// 追加する関数も同じファイルから export します。
// sizeSummary(items: readonly { width: number; height: number }[],
//   options: { minArea?: number }): { total: number; largest: [number, string] | undefined }
// 幅と高さだけが共通の配列から、面積が下限（省略なら0）以上のものを対象に、
// 合計面積と最大の1件を返します。largest は [入力中の位置（0始まり）, sizeText の結果]。
// 同率なら先頭、対象なしなら undefined です。辺の長さは0以上です。
// 例 sizeSummary([{width:1,height:2},{width:3,height:2},{width:6,height:1}],{minArea:3}) → {total:12,
//   largest:[1,"3 × 2"]}
//
// 復習 問15、問18、問19、02章Q02問6、02章Q04問12、02章Q06問20

export type Paper = { width: number; height: number };

export function sizeText() {}
