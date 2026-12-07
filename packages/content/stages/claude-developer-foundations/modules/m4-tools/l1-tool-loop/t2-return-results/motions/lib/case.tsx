import { colors, Slip } from "./parts";

export const choiceItems = [
  { id: "A", lines: ["tool_use の発言のすぐあとに、", "user の発言で tool_result を返す"] },
  { id: "B", lines: ["system の文を長くして、", "結果を詳しく書き足す"] },
  { id: "C", lines: ["tool_use_id に、ツールの name を", "書いて送る"] },
];

/** 問題と答えで共通の、左側の状況。x=100..1160。 */
export function CaseView({
  sheet = 1,
  frame = 0,
  app = 1,
}: {
  sheet?: number;
  frame?: number;
  app?: number;
}) {
  return (
    <g>
      <Slip
        x={630}
        y={290}
        width={980}
        title="いまのアプリの処理"
        rows={[{ text: "結果を system に書き足して送る", color: colors.app }]}
        fontSize={30}
        border={colors.app}
        amount={app}
        frame={frame}
      />
      <Slip
        x={630}
        y={520}
        width={980}
        title="返ってきたエラー"
        rows={[
          { text: "tool_use ids were found without", color: colors.error },
          { text: "tool_result blocks immediately after", color: colors.error },
        ]}
        fontSize={28}
        border={colors.error}
        amount={sheet}
      />
    </g>
  );
}
