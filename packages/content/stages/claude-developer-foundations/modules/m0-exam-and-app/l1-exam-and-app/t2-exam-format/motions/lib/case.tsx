import { Card, colors, Lines, Txt } from "./parts";
import { Appear } from "./shared";

export const QUESTION = "結果の使い方は？";
export const CASE_LINES = [
  "合格で、スケールスコアは 735 でした。",
  "分野ごとの正答率は、",
  "評価が 60%、ツールが 80% です。",
];

export function CaseCard({ amount = 1 }: { amount?: number }) {
  return (
    <Card x={540} y={520} w={900} h={520} amount={amount} color={colors.blue}>
      <Txt y={-190} size={34} color={colors.blue}>
        場面
      </Txt>
      <Lines lines={CASE_LINES} y={20} size={44} gap={1.6} />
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

export const OPTIONS = [
  { id: "A", lines: ["735 を正答率と読み、", "間違えた問題数を数える"] },
  { id: "B", lines: ["スケールスコアで合否を確かめ、", "評価の分野を復習する"] },
  { id: "C", lines: ["評価の正答率が低いので、", "不合格だったと判断する"] },
];
