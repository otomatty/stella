import { colors, Slip } from "./parts";

export const choiceItems = [
  { id: "A", lines: ["例外を受け止め、同じ tool_use_id に", "is_error の結果で原因を返す"] },
  { id: "B", lines: ["tool_result は返さず、最初から", "新しいリクエストをやり直す"] },
  { id: "C", lines: ["空の文字列を、通常の結果として", "返し、ログに失敗を残す"] },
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
        rows={[
          { text: "getOrderStatus が例外を投げる", color: colors.error },
          { text: "例外をログに書いて、処理を終える", color: colors.ink },
        ]}
        fontSize={30}
        border={colors.app}
        amount={app}
        frame={frame}
      />
      <Slip
        x={630}
        y={560}
        width={980}
        title="Claude の状態"
        rows={[{ text: "tool_use の結果を待っている", color: colors.claude }]}
        fontSize={30}
        border={colors.claude}
        amount={sheet}
      />
    </g>
  );
}
