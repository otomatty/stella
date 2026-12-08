import { Card, colors, Lines, type Option, OptionList, Txt } from "./parts";
import { Appear, progress } from "./shared";

export const QUESTION = "この人が受ける資格は？";
export const CASE_LINES = [
  "注文サポートの開発を担当する人が、",
  "Claude API で問い合わせを送り、",
  "注文を調べる処理とつなぎます。",
];
export const NAMES: Option[] = [
  { id: "A", lines: ["Associate: Foundations"] },
  { id: "B", lines: ["Developer: Foundations"] },
  { id: "C", lines: ["Architect: Professional"] },
];
export const ROLES: Option[] = [
  { id: "A", lines: ["Associate: Foundations", "案件に関わる人全般向け"] },
  { id: "B", lines: ["Developer: Foundations", "アプリを作るエンジニア向け"] },
  { id: "C", lines: ["Architect: Professional", "統合の設計や評価を扱う上級"] },
];

export function CaseCard({ amount = 1 }: { amount?: number }) {
  return (
    <Card x={540} y={520} w={900} h={520} amount={amount} color={colors.blue}>
      <Txt y={-190} size={30} color={colors.blue}>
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

export { OptionList, progress };
