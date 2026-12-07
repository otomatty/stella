import { colors, Slip } from "./parts";

export const choiceItems = [
  { id: "A", lines: ["状態と受付日だけを、上限つきで", "返し、打ち切りを伝える"] },
  { id: "B", lines: ["全項目を返したまま、回答を", "短くするよう system に書く"] },
  { id: "C", lines: ["地域ごとに別のツールを作り、", "それぞれ全項目を返す"] },
];

/** 問題と答えで共通の、左側の状況。 */
export function CaseView({ frame = 0, sheet = 1 }: { frame?: number; sheet?: number }) {
  return (
    <g>
      <Slip
        x={630}
        y={290}
        width={980}
        title="いまのツールの結果"
        rows={[
          { text: "返品の受付 120 件", color: colors.app },
          { text: "どの件も、全項目つき", color: colors.ink },
        ]}
        fontSize={30}
        border={colors.app}
        frame={frame}
      />
      <Slip
        x={630}
        y={560}
        width={980}
        title="Claude にしてほしい仕事"
        rows={[{ text: "返品の状況を、数件だけ案内する", color: colors.claude }]}
        fontSize={30}
        border={colors.claude}
        amount={sheet}
      />
    </g>
  );
}
