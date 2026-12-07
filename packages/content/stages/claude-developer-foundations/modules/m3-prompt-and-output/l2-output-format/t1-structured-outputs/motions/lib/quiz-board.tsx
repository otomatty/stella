import { type Choice, ChoiceList, QuizHead, colors } from "./kit";

const choices: Choice[] = [
  { id: "A", lines: ["output_config.format に", "スキーマを渡して送る"] },
  { id: "B", lines: ["system に、項目を欠かさないよう", "書き足す"] },
  { id: "C", lines: ["stop_sequences に、", "閉じ括弧を指定する"] },
];
export const QUESTION = "最も適切な直し方は、どれでしょうか。";
const rows = [
  { text: "返品の問い合わせから、注文番号と用件を取り出す。", size: 32 },
  {
    text: "system で JSON を頼んだが、項目の欠けた応答が混ざった。",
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
