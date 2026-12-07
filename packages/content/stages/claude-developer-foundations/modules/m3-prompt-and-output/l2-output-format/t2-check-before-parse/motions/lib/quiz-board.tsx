import { type Choice, ChoiceList, QuizHead, colors } from "./kit";

const choices: Choice[] = [
  { id: "A", lines: ["stop_reason を確かめ、max_tokens なら", "上限を上げて送り直す"] },
  { id: "B", lines: ["JSON.parse を try と catch で囲み、", "空の結果として次へ進める"] },
  { id: "C", lines: ["欠けた部分を補って、JSON として読む"] },
];
export const QUESTION = "最も適切な直し方は、どれでしょうか。";
const rows = [
  { text: "取り込み処理が、JSON.parse で例外を出した。", size: 32 },
  {
    text: "応答は stop_reason が max_tokens で、本文が途中で切れていた。",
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
