import { colors, Slip } from "./parts";

export const choiceItems = [
  { id: "A", lines: ["説明を、いつ使うかで", "書き分ける"] },
  { id: "B", lines: ["strict: true を付けて、", "入力の型をそろえる"] },
  { id: "C", lines: ["system に、正しいツールを", "選ぶよう書き足す"] },
];

/** 問題と答えで共通の、左側の状況。 */
export function CaseView({ frame = 0, sheet = 1 }: { frame?: number; sheet?: number }) {
  return (
    <g>
      <Slip
        x={630}
        y={290}
        width={980}
        title="記録"
        rows={[
          { text: "依頼  A-1042 はいつ届く？", color: colors.ink },
          { text: "呼ばれた  check_return", color: colors.error },
        ]}
        fontSize={30}
        border={colors.app}
      />
      <Slip
        x={630}
        y={560}
        width={980}
        title="ツールの説明"
        rows={[
          { text: "get_order_status  注文を調べます", color: colors.claude },
          { text: "check_return  注文を調べます", color: colors.claude },
        ]}
        fontSize={30}
        border={colors.claude}
        amount={sheet}
        frame={frame}
      />
    </g>
  );
}
