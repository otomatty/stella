import { Card, colors, Lines, type Option, Txt } from "./parts";
import { Appear } from "./shared";

export const QUESTION = "計画への反映は？";
export const CASE_LINES = [
  "アプリケーションと統合 (20%) の",
  "「統合のレジリエンス」は、",
  "対応の候補は浮かびますが、",
  "選ぶ理由を言えません。",
];
export const OPTIONS: Option[] = [
  { id: "A", lines: ["「説明できる」にして、", "次の分野へ進む"] },
  { id: "B", lines: ["「あいまい」を付け、理由を", "説明する練習を入れる"] },
  { id: "C", lines: ["配点が高いので、", "全スキルを読み直す"] },
];

export function CaseCard({ amount = 1 }: { amount?: number }) {
  return (
    <Card x={540} y={520} w={900} h={560} amount={amount} color={colors.blue}>
      <Txt y={-210} size={34} color={colors.blue}>
        自己評価
      </Txt>
      <Lines lines={CASE_LINES} y={20} size={42} gap={1.6} />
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
