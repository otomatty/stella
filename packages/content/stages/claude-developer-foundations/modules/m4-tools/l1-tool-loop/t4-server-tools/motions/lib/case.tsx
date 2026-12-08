import { colors, Slip } from "./parts";

export const choiceItems = [
  { id: "A", lines: ["検索は Anthropic 側で完了済み。", "結果を返す処理は足さない"] },
  { id: "B", lines: ["実行の記録が空なので、アプリで", "検索し tool_result で返す"] },
  { id: "C", lines: ["web_search を get_order_status", "と同じ形で定義し直す"] },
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
        title="アプリ側の記録"
        rows={[
          { text: "ツール: web_search", color: colors.claude },
          { text: "アプリが実行したツール: 0 件", color: colors.ink },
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
        title="届いた応答"
        rows={[
          { text: "web_search_tool_result", color: colors.claude },
          { text: "text: 配送状況の案内文", color: colors.ink },
        ]}
        fontSize={30}
        border={colors.claude}
        amount={sheet}
      />
    </g>
  );
}
