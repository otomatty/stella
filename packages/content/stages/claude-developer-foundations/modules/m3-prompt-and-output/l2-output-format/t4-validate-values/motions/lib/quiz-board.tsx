import { type Choice, ChoiceList, QuizHead, colors } from "./kit";

const choices: Choice[] = [
  { id: "A", lines: ["台帳の購入数と照らし、超えていれば", "受付に渡さず確認に回す"] },
  { id: "B", lines: ["個数を台帳の購入数に直して、", "受付に渡す"] },
  { id: "C", lines: ["スキーマに maximum を書き足して、", "もう一度送る"] },
];
export const QUESTION = "最も適切な処理は、どれでしょうか。";
const rows = [
  { text: "返品の JSON は、スキーマにも型にも合っている。", size: 32 },
  {
    text: "注文 A-1042 は 2 個の購入だが、返品の個数が 5 個になっている。",
    size: 32,
    color: colors.error,
  },
];

/** 確認の問題と答えで共通の盤面。 */
export function QuizBoard({
  head = 1,
  caseAmount = 1,
  amounts,
  marks,
  tags,
  tagAmounts,
  dim,
}: {
  head?: number;
  caseAmount?: number;
  amounts?: readonly number[];
  marks?: readonly number[];
  tags?: readonly string[];
  tagAmounts?: readonly number[];
  dim?: readonly number[];
}) {
  return (
    <g>
      <QuizHead question={QUESTION} rows={rows} amount={head} caseAmount={caseAmount} caseH={140} />
      <ChoiceList
        items={choices}
        top={470}
        amounts={amounts}
        marks={marks}
        answer={0}
        tags={tags}
        tagAmounts={tagAmounts}
        dim={dim}
      />
    </g>
  );
}
