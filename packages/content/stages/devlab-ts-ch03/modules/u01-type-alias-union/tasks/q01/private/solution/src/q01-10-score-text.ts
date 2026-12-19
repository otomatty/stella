// 問10 型 Score（数値か "欠席"）を定義して export し、scoreText(score: Score) を書く。数値なら「80点」、"欠席" ならそのまま
//     例: scoreText(80) → "80点"
// 引数と戻り値に型注釈を付ける。
// 文字列のリテラル値と === で比較し、場合を分ける。

export type Score = number | "欠席";

export function scoreText(score: Score): string {
  return score === "欠席" ? score : `${score}点`;
}

export function scoreLine(row: { name: string; score: Score }): string {
  return `${row.name.trim()}：${scoreText(row.score)}`;
}
