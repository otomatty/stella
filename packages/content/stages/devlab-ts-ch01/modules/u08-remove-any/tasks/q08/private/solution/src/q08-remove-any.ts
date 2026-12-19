// 問題
// 下のコードは、テストの点数を集計する関数です。引数と戻り値が any なので、型のチェックが効いていません。
// そのせいで見落とされているバグが、2つあります。
//
// 1. any をすべて、正しい型に書き換える（any を1つも残さない）
//    数値の配列の型は number[] と書く（配列は02章で詳しく扱う）
// 2. 型のチェックで見つかったバグを直す
// 3. average は、scores が空の配列なら Error を投げるようにする
// 4. report の文字列の組み立てを、+ ではなくテンプレートリテラル（`…${式}…`）に書き換える
//    （1と4は、書き方のチェック（ESLint）でも確かめます）
//
// 例: report("田中", [80, 90, 70]) → "田中さんの平均点は80.0点（A）"
//
// 説明すること（答えは、この下に // のコメントで書く）
// - any を外したことで見つかったバグは何だったか
// - any のままだと、どんなときに困るか

// バグ1: scores.lenght（length のつづり違い）で NaN になっていた
// バグ2: avg.toFixd（toFixed のつづり違い）で実行時に TypeError になっていた
export function average(scores: number[]): number {
  if (scores.length === 0) {
    throw new Error("点数が1つもありません");
  }
  let sum = 0;
  for (const score of scores) {
    if (!Number.isFinite(score) || score < 0 || score > 100) {
      throw new Error("点数が不正です");
    }
    sum += score;
  }
  return sum / scores.length;
}

export function toGrade(score: number): "A" | "B" | "C" {
  if (score >= 80) {
    return "A";
  }
  if (score >= 60) {
    return "B";
  }
  return "C";
}

export function report(name: string, scores: number[]): string {
  const student = name.trim();
  if (student === "") {
    throw new Error("名前が空です");
  }
  const avg = average(scores);
  return `${student}さんの平均点は${avg.toFixed(1)}点（${toGrade(avg)}）`;
}
