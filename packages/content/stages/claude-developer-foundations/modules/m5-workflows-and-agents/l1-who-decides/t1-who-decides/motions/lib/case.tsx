import { Chip, colors, Slip } from "./parts";

export const choiceItems = [
  { id: "A", lines: ["ワークフロー。順番を", "コードが決めている"] },
  { id: "B", lines: ["エージェント。ツールを", "使っているから"] },
  { id: "C", lines: ["ワークフロー。ただし", "ツールは使えない"] },
];

/** 問題と答えで共通の、左側の状況。x=100..1160。 */
export function CaseView({
  slip = 1,
  frame = 0,
  note = 1,
}: {
  slip?: number;
  frame?: number;
  note?: number;
}) {
  return (
    <g>
      <Slip
        x={630}
        y={280}
        width={960}
        title="コードに書かれた順番"
        rows={[
          { text: "1 注文を確認する", color: colors.app },
          { text: "2 規約を検索する", color: colors.app },
          { text: "3 返信を作る", color: colors.claude },
        ]}
        fontSize={34}
        amount={slip}
        frame={frame}
      />
      <Chip
        x={630}
        y={640}
        text="各段で、ツールを使う"
        color={colors.app}
        font={34}
        amount={note}
      />
    </g>
  );
}
