// 文と動きの対応 (左にコード、右に図)
// 0 「例は、タグで包んで、指示と区別します。」2・6 行目と 3 行目を明るくし example に琥珀の下線。右に紫の「指示」と琥珀の「例」の札。
// 1 「例の数は、三つから五つが目安です。」3〜5 行目。右に大きく「3〜5 個」。
// 2 「同じ指示で送り直すと、要約が例の形にそろいます。」札を消し、同じ形の三つの要約。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, FigureScene } from "./lib/kit";
import { withExamples } from "./lib/code";

const replies = [
  "注文 BK-31: 返品の相談",
  "注文 BK-52: 配送日の変更",
  "注文 BK-26: 領収書の再発行",
];
export default function WrapAndCount(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      code={{
        lines: withExamples,
        y: 300,
        fontSize: 28,
        lit: [[1, 2, 3, 5], [3, 4, 5], [6]],
        underlines: [{ line: 3, text: "example", color: colors.amber, beat: 0 }],
      }}
      els={[
        {
          at: 0,
          x: 1450,
          y: 400,
          out: 2,
          node: <Card w={560} h={110} color={colors.violet} size={34} lines={["指示"]} />,
        },
        {
          at: 0,
          x: 1450,
          y: 560,
          out: 2,
          node: <Card w={560} h={110} color={colors.amber} dashed size={34} lines={["例"]} />,
        },
        {
          at: 1,
          x: 1450,
          y: 800,
          out: 2,
          node: (
            <text textAnchor="middle" fontSize={110} fontWeight={700} fill={colors.violet}>
              3〜5 個
            </text>
          ),
        },
        ...replies.map((t, i) => ({
          at: 2,
          x: 1450,
          y: 330 + i * 150,
          node: (
            <Card
              w={660}
              h={104}
              title={i === 0 ? "返ってきた要約" : undefined}
              color={colors.blue}
              size={32}
              lines={[t]}
            />
          ),
        })),
      ]}
    />
  );
}
