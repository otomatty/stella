import { Card, colors, Lines, type Option, Txt } from "./parts";
import { Appear } from "./shared";

export const QUESTION = "開く資料は？";
export const CASE_LINES = [
  "注文サポートの開発で、",
  "問い合わせを送る",
  "リクエストの形を確かめたい。",
];
export const OPTIONS: Option[] = [
  { id: "A", lines: ["試験ガイド"] },
  { id: "B", lines: ["Claude Developer Platform の", "Messages API のページ"] },
  { id: "C", lines: ["Claude Code のドキュメントの", "Agent SDK のページ"] },
];

export function CaseCard({ amount = 1 }: { amount?: number }) {
  return (
    <Card x={540} y={520} w={900} h={520} amount={amount} color={colors.blue}>
      <Txt y={-190} size={34} color={colors.blue}>
        場面
      </Txt>
      <Lines lines={CASE_LINES} y={20} size={46} gap={1.6} />
    </Card>
  );
}

export function Question({ amount = 1 }: { amount?: number }) {
  return (
    <Appear x={960} y={150} amount={amount}>
      <Txt size={50}>{QUESTION}</Txt>
    </Appear>
  );
}
