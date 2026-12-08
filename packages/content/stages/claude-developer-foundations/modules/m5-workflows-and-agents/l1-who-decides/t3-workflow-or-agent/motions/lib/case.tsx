import { colors, Slip } from "./parts";

export const choiceItems = [
  { id: "A", lines: ["決まった 3 段の", "プロンプトの連鎖"] },
  { id: "B", lines: ["入力の種類ごとの", "ルーティング"] },
  { id: "C", lines: ["手順を Claude に任せる", "エージェント"] },
];

/** 問題と答えで共通の、左側の状況。x=100..1160。 */
export function CaseView({
  first = 1,
  second = 1,
  frame = 0,
}: {
  first?: number;
  second?: number;
  frame?: number;
}) {
  return (
    <g>
      <Slip
        x={630}
        y={260}
        width={960}
        title="返品の相談の仕事"
        rows={[{ text: "調べて、手続きを進める", color: colors.ink }]}
        fontSize={36}
        amount={first}
      />
      <Slip
        x={630}
        y={500}
        width={960}
        title="依頼ごとに変わること"
        rows={[
          { text: "調べる場所", color: colors.app },
          { text: "確認する書類の数", color: colors.app },
        ]}
        fontSize={36}
        border={colors.app}
        amount={second}
        frame={frame}
      />
    </g>
  );
}
