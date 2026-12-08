import { colors, Slip } from "./parts";

export const choiceItems = [
  { id: "A", lines: ["結果に番号の形式と、利用者へ", "の確認を書く"] },
  { id: "B", lines: ["結果は変えず、同じ入力を", "送り直す回数を増やす"] },
  { id: "C", lines: ["system に、番号を正確に", "扱うよう書き足す"] },
];

/** 問題と答えで共通の、左側の状況。 */
export function CaseView({ frame = 0, sheet = 1 }: { frame?: number; sheet?: number }) {
  return (
    <g>
      <Slip
        x={630}
        y={290}
        width={980}
        title="ツールの結果"
        rows={[
          { text: "content  失敗", color: colors.error },
          { text: "受付番号の欄に、店舗名が入っていた", color: colors.ink },
        ]}
        fontSize={30}
        border={colors.app}
        frame={frame}
      />
      <Slip
        x={630}
        y={560}
        width={980}
        title="Claude の答え"
        rows={[{ text: "返品の受付は、存在しません", color: colors.claude }]}
        fontSize={30}
        border={colors.claude}
        amount={sheet}
      />
    </g>
  );
}
