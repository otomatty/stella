import { colors, Slip } from "./parts";

export const choiceItems = [
  { id: "A", lines: ["name と input を読み、", "アプリが関数を実行する"] },
  { id: "B", lines: ["Claude が結果を持ってくるまで、", "同じリクエストを待ち続ける"] },
  { id: "C", lines: ["description を詳しく書いて、", "Claude に関数を実行させる"] },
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
        y={300}
        width={960}
        title="届いた応答"
        rows={[
          { text: 'stop_reason: "tool_use"', color: colors.claude },
          { text: 'name: "get_order_status"', color: colors.app },
        ]}
        fontSize={32}
        amount={sheet}
        frame={frame}
      />
      <Slip
        x={630}
        y={600}
        width={960}
        title="いまのアプリの処理"
        rows={[{ text: "content を、そのまま画面に表示する", color: colors.ink }]}
        fontSize={30}
        border={colors.app}
        amount={app}
      />
    </g>
  );
}
