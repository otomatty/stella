// 文と動きの対応 (左に担当者の一覧、右に Claude)
// 0 「注文サポートは、問い合わせを一行に要約して、一覧に出しています。」一覧の札と Claude。
// 1 「いまの要約は、書き方が毎回少しずつ違います。」一覧に書き方の違う三行。
// 2 「一覧には、同じ形にそろえて出したいと思います。」点線の「そろえたい形」の札。
// 3 「指示を、どう直せばよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, FigureScene, Lines } from "./lib/kit";

const rows = ["注文 BK-42 の返品について", "返品の相談です (BK-17)", "BK-08 / 領収書の件"];
export default function Situation(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      art={{ robot: { x: 1660, y: 800, s: 0.6 } }}
      els={[
        {
          at: 0,
          x: 480,
          y: 480,
          node: <Card w={760} h={420} title="担当者の一覧" color={colors.blue} />,
        },
        ...rows.map((t, i) => ({
          at: 1,
          x: 480,
          y: 380 + i * 100,
          node: <Lines lines={[t]} size={38} anchor="start" x={-330} />,
        })),
        {
          at: 2,
          x: 1160,
          y: 480,
          node: (
            <Card
              w={440}
              h={130}
              title="そろえたい形"
              color={colors.amber}
              dashed
              size={34}
              lines={["注文番号: 用件"]}
            />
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
    />
  );
}
