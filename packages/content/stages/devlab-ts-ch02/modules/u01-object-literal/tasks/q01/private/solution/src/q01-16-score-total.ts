// 問16 成績 { math, english, science } の合計点を返す
//     例: scoreTotal({ math: 80, english: 70, science: 90 }) → 240
// 引数と戻り値には型注釈を付けます。
// オブジェクトの型は { name: string; age: number } のように書きます。型に type で名前を付けてもかまいません。
export function scoreTotal(score: { math: number; english: number; science: number }): number {
  return score.math + score.english + score.science;
}

export function scoreGrade(score: {
  math: number;
  english: number;
  science: number;
}): "A" | "B" | "C" {
  const mean = Math.round(scoreTotal(score) / 3);
  if (mean >= 80) {
    return "A";
  }
  return mean >= 60 ? "B" : "C";
}
