import { type Choice, ChoiceList, QuizHead, colors } from "./kit";

const choices: Choice[] = [
  { id: "A", lines: ["理由を述べる一文のあとに、連絡時刻を", "知らせる一文を続けるよう頼む"] },
  { id: "B", lines: ["箇条書きの記号を使わず、理由と時刻を", "別の行に書くよう頼む"] },
  { id: "C", lines: ["理由と連絡時刻に、見出しを付けるよう頼む"] },
];
export const QUESTION = "最も適切な直し方は、どれでしょうか。";
const rows = [
  { text: "現在の指示は「マークダウンを使わずに書いてください」。", size: 32 },
  {
    text: "出力は「配送車の点検」「次の連絡は 17 時」と、語句が断片的。",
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
