// 問20 共通する辺の長さから面積の合計と最大の図形を求める
// 関数を2つ書く。どちらも export する。
// Paper 型は定義済み。
// 引数と戻り値に型注釈を付ける。
//
// 1. sizeText
//   引数: x（{ width: number; height: number }）
//   戻り値: string
//     width と height を " × " でつないだ "210 × 297" の形
//   例: sizeText({ width: 210, height: 297 }) → "210 × 297"
//
// 2. sizeSummary
//   引数: items（readonly { width: number; height: number }[]）※ 幅と高さは0以上
//   引数: options（{ minArea?: number }）※ minArea は面積の下限。省略時は0
//   戻り値: { total: number; largest: [number, string] | undefined }
//     total → 対象の面積の合計。対象がなければ0
//     largest → 最大の図形の [元の位置（0から数える）, sizeText の結果]。対象がなければ undefined
//   条件:
//     - 幅と高さがあれば、追加の項目が異なる図形が混ざってもよい
//     - 面積（width × height）が下限以上の図形だけを対象にする
//     - 最大の面積が同じ図形が複数あれば、入力で最初に出たものを選ぶ
//     - 元の配列を変えない
//   例:
//     items: [{ width: 1, height: 2 }, { width: 3, height: 2 }, { width: 6, height: 1 }]
//     options: { minArea: 3 }
//     結果: { total: 12, largest: [1, "3 × 2"] }
//   例:
//     items: [{ width: 0, height: 1 }]
//     options: {}
//     結果: { total: 0, largest: [0, "0 × 1"] }
//   （図は Web の問題ページにあります）
//
// 復習 問15、問18、問19、02章Q02問6、02章Q04問12、02章Q06問20

export type Paper = { width: number; height: number };

export function sizeText() {}
