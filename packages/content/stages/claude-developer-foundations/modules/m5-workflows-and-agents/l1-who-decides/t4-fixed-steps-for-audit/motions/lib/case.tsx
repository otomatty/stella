import { colors, Slip } from "./parts";

export const choiceItems = [
  { id: "A", lines: ["エージェントに規程の順を", "指示し、報告に手順を書かせる"] },
  { id: "B", lines: ["コードで検品、登録、返金の", "順に呼び、各段の入出力を記録する"] },
  { id: "C", lines: ["エージェントに任せ、", "各ツールの呼び出し時刻だけ記録する"] },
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
        y={240}
        width={960}
        title="返品の受け入れの規程"
        rows={[
          { text: "1 検品する", color: colors.app },
          { text: "2 在庫に登録する", color: colors.app },
          { text: "3 返金する", color: colors.app },
        ]}
        fontSize={34}
        amount={first}
      />
      <Slip
        x={630}
        y={600}
        width={960}
        title="監査で説明すること"
        rows={[
          { text: "規程の順に進んだこと", color: colors.ink },
          { text: "検品済みの本だけを登録したこと", color: colors.ink },
        ]}
        fontSize={34}
        border={colors.accent}
        amount={second}
        frame={frame}
      />
    </g>
  );
}
