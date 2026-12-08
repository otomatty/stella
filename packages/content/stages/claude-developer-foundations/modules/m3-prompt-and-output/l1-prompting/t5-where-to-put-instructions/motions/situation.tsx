// 文と動きの対応 (左にルールとメモ、右に Claude)
// 0 「注文サポートは、毎回同じ返品のルールで案内しています。」紫の「共通のルール」の札と Claude。
// 1 「注文ごとに、その注文だけの特例を書いたメモもあります。」青の「この注文のメモ」の札。
// 2 「メモの特例を、ほかの注文に広げずに案内したいと思います。」「ほかの注文」の札に、赤の✕の矢印。
// 3 「ルールとメモを、どこに書けばよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, colors, FigureScene } from "./lib/kit";

export default function Situation(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      art={{ robot: { x: 1660, y: 800, s: 0.6 } }}
      els={[
        {
          at: 0,
          x: 560,
          y: 330,
          node: (
            <Card
              w={780}
              h={150}
              title="毎回同じ"
              color={colors.violet}
              size={36}
              lines={["共通のルール", "返品は到着後七日以内"]}
            />
          ),
        },
        {
          at: 1,
          x: 560,
          y: 590,
          node: (
            <Card
              w={780}
              h={150}
              title="この注文だけ"
              color={colors.blue}
              size={36}
              lines={["この注文のメモ", "特装本は十四日以内"]}
            />
          ),
        },
        { at: 2, x: 560, y: 850, node: <Chip text="ほかの注文" color={colors.ink} font={34} /> },
        {
          at: 2,
          x: 1010,
          y: 850,
          node: (
            <g>
              <Chip text="特例は広げない" color={colors.red} font={32} />
            </g>
          ),
        },
        {
          at: 3,
          x: 1660,
          y: 250,
          node: (
            <text textAnchor="middle" fontSize={190} fontWeight={700} fill={colors.pink}>
              ?
            </text>
          ),
        },
      ]}
      arrows={[{ at: 2, from: { x: 560, y: 680 }, to: { x: 560, y: 790 }, color: colors.red }]}
    />
  );
}
