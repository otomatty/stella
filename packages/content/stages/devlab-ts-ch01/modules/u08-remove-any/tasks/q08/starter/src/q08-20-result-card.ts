// 問20 氏名と2回の点数から成績票を作る
// 2つの関数の any を具体的な型に直し、処理の誤りも直す。
// どちらも function で宣言し、引数と戻り値に型注釈を付ける。
//
// 1. grade
//   引数: score（number）※ 点数
//   戻り値: "A" | "B" | "C"
//     80以上 → "A"
//     60以上80未満 → "B"
//     60未満 → "C"
//   例: grade(75) → "B"
//   例: grade(80) → "A"
//
// 2. resultCard
//   引数: name（string）※ 氏名
//   引数: a（number）※ 1回目の得点
//   引数: b（number）※ 2回目の得点
//   戻り値: string
//     氏名が空の文字列、または不正な得点がある → "入力エラー"
//     それ以外 → 氏名、平均点、評価を並べた "上野：80点（A）" の形
//   条件:
//     - 氏名は前後の空白を除いて扱う
//     - 得点ごとに0〜100の有限な数か確かめる。NaN や Infinity は不正
//     - 平均点を整数に四捨五入し、その点数を grade で評価する
//   例: resultCard(" 上野 ", 79, 80) → "上野：80点（A）"
//   例: resultCard("上野", 88, Infinity) → "入力エラー"
//
// 復習 問12、問16、問18、01章Q03問19、01章Q05問9、01章Q06問18、01章Q07問6

export function grade(score: any): any {
  return score > 80 ? "A" : "C";
}
export function resultCard(name: any, a: any, b: any): any {
  const score = a + b / 2;
  return `${name}：${score}点（${grade(score)}）`;
}
