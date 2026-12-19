// 問20 氏名と2回の点数から成績票を作る
// grade は数値1つを受け取り、80以上なら A、60以上なら B、それ未満なら C。戻り値の型をこの3種類に限定します。
// resultCard は氏名の文字列と2つの数値を受け取ります。氏名の前後の空白を除き、空欄か、
// 得点のどちらかが0〜100の有限な数でなければ「入力エラー」を返します。
// 正しければ平均を整数に四捨五入してから grade で評価し、例の形にします。
// すべての any と処理の誤りを直してください。
// 例　resultCard(" 上野 ", 79, 80) → "上野：80点（A）"
// 関数は function で宣言し、引数と戻り値に型注釈を付けてください。
//
// 復習　問12、問16、問18、01章Q03問19、01章Q05問9、01章Q06問18、01章Q07問6

export function grade(score: any): any {
  return score > 80 ? "A" : "C";
}
export function resultCard(name: any, a: any, b: any): any {
  const score = a + b / 2;
  return `${name}：${score}点（${grade(score)}）`;
}
