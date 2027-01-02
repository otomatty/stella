// 問題
// 点数を集計する3つの関数の any と処理の誤りを直す。
// すべて function で宣言し、引数と戻り値に型注釈を付ける。
// any のため、型のチェックで誤りを2つ見落としている。
//
// - any をすべて具体的な型に直す。
// - 型のチェックで見つかった2つの誤りを直す。
// - average で空の配列を受け取ったら Error を投げる。
// - report の文字列はテンプレートリテラル（`…${式}…`）で組み立てる。
// - toGrade の戻り値の型を指定の3種類に限る。
// - average で得点を確かめ、report で名前を整えて確かめる。
//
// any を残さないことと、テンプレートリテラルを使うことは、書き方のチェックでも確かめる。
// 数値の配列の型は number[] と書く。配列は02章で詳しく扱う。
//
// 1. average
//   引数: scores（number[]）※ 得点の配列
//   戻り値: number
//     空の配列、または0〜100の有限な数以外を含む → Error を投げる
//     それ以外 → 得点の平均（小数は丸めない）
//   条件: Error のメッセージは自由
//   例: average([80, 90, 70]) → 80
//   例: average([]) → Error を投げる
//
// 2. toGrade
//   引数: score（number）※ 丸める前の平均点
//   戻り値: "A" | "B" | "C"
//     80以上 → "A"
//     60以上80未満 → "B"
//     60未満 → "C"
//   例: toGrade(70) → "B"
//   例: toGrade(79.5) → "B"
//
// 3. report
//   引数: name（string）※ 名前
//   引数: scores（number[]）※ 得点の配列
//   戻り値: string
//     名前が空の文字列、または平均を求められない得点 → Error を投げる
//     それ以外 → "田中さんの平均点は80.0点（A）" の形
//   条件:
//     - 名前は前後の空白を除いて扱う
//     - 得点の平均は average で求める
//     - 表示する平均点は小数第1位まで（整数でも ".0" を付ける）
//     - 評価は丸める前の平均を toGrade に渡して求める
//     - Error のメッセージは自由
//   例: report("田中", [80, 90, 70]) → "田中さんの平均点は80.0点（A）"
//   例: report(" 上野 ", [79, 80]) → "上野さんの平均点は79.5点（B）"
//
// 復習 問16、問18、問20、01章Q01問5、01章Q04問10、01章Q06問18、01章Q07問6

export function average(scores: any): any {
  let sum = 0;
  for (const score of scores) {
    sum += score;
  }
  return sum / scores.lenght;
}

export function toGrade(score: any): any {
  if (score >= 80) {
    return "A";
  }
  if (score >= 60) {
    return "B";
  }
  return "C";
}

export function report(name: any, scores: any): any {
  const avg = average(scores);
  return name + "さんの平均点は" + avg.toFixd(1) + "点（" + toGrade(avg) + "）";
}
