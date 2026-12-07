export const rows = [
  "夜間の集計が、結果を保存する",
  "予算上限で終わった実行は、別に記録",
  "出力の形式は、json を使う",
];

export const choices = [
  { id: "A", lines: ["回答の本文を読み、", "「失敗」とあれば", "失敗として記録する"] },
  { id: "B", lines: ["subtype を読み、", "success のときだけ", "result を取り出す"] },
  { id: "C", lines: ["text の出力の末尾を", "読み、費用の有無で", "成功を判定する"] },
];
