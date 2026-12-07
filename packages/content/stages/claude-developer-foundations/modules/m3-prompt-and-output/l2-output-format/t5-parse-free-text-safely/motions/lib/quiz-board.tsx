import { type Choice, ChoiceList, QuizHead, colors } from "./kit";

const choices: Choice[] = [
  { id: "A", lines: ["先頭のタグの ID に転送する"] },
  { id: "B", lines: ["末尾のタグの ID に転送する"] },
  { id: "C", lines: ["転送を保留し、タグを 1 組だけ書くよう", "指定して作り直す"] },
];
export const QUESTION = "最も適切な処理は、どれでしょうか。";
const rows = [
  {
    text: "返信に、<team> のタグが 2 組あった。SHIPPING と RETURNS。",
    size: 32,
    color: colors.error,
  },
  { text: "どちらの ID も、転送先の一覧にある。", size: 32 },
];

/** 確認の問題と答えで共通の盤面。正解は C。 */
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
        answer={2}
        tags={tags}
        tagAmounts={tagAmounts}
        dim={dim}
      />
    </g>
  );
}
