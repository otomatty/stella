// 問題
// 名前と得点の組を表す型 Scores は定義済みです。次の3つの関数を書いてください。
// 引数と戻り値には型注釈を付けること。
//
// 1. totalScore(scores)
//    得点の合計を返す
//
// 2. topScorer(scores)
//    最高得点の人の名前を返す。同点なら先に出てきた人。scores が空なら undefined を返す
//
// 3. passedNames(scores, border)
//    border 点以上の人の名前を、出てきた順に配列で返す
//
// ヒント: Object.keys、Object.values、Object.entries
//
// 追加する関数も同じファイルから export します。
// classSummary(scores: Scores, border: number): { mean: number; winner: string | undefined; passed: string[] }
// totalScore と topScorer は全員を対象にします。平均は小数第1位まで四捨五入し、空なら0。
// passedNames で得た合格者は得点の高い順、同点なら元の列挙順にします。
// 例 classSummary(Object.freeze({a:70,b:90,c:90}),70) → {mean:83.3,winner:"b",passed:["b","c","a"]}
//
// 復習 02章Q04問14、02章Q05問9、02章Q06問17、02章Q08問10、02章Q08問18

export type Scores = { [name: string]: number };

export function totalScore() {}

export function topScorer() {}

export function passedNames() {}
