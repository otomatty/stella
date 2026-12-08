import { Card, colors, Lines, type Option, Txt } from "./parts";
import { Appear } from "./shared";

export const QUESTION = "どこを直すのが適切か？";
export const CASE_LINES = [
  "ほかの人の注文の回答が出ました。",
  "問い合わせの番号に受付日を使い、",
  "同じ日の番号が重なっていました。",
];
export const OPTIONS: Option[] = [
  { id: "A", lines: ["問い合わせごとに別の番号を付け、", "その番号で回答を選ぶ"] },
  { id: "B", lines: ["回答の表示を、", "少し遅らせる"] },
  { id: "C", lines: ["回答を選ぶのをやめ、", "全員に同じ回答を出す"] },
];

export function CaseCard({ amount = 1, lines = 3 }: { amount?: number; lines?: number }) {
  return (
    <Card x={540} y={520} w={900} h={520} amount={amount} color={colors.blue}>
      <Txt y={-190} size={34} color={colors.blue}>
        場面
      </Txt>
      <Lines lines={CASE_LINES.slice(0, lines)} y={20} size={42} gap={1.7} />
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
