export const rows = [
  "承認する人: いない",
  "任せる: テストの実行と、読み取り",
  "止める: 確認が必要な、ほかの操作",
];

export const choices = [
  { id: "A", lines: ["-p だけで実行し、", "CLAUDE.md に", "「テストだけ」と書く"] },
  { id: "B", lines: ["-p に dontAsk を付け、", "Bash(npm test) と", "Read を許可する"] },
  { id: "C", lines: ["--bare を付けて、", "許可の指定は", "省いて実行する"] },
];
