// 文と動きの対応 (左にコード、右に図)
// 0 「いまの指示は、言葉だけで形を伝えています。」1 行目を明るくし system に紫の下線。
// 1 「同じ指示で三回送ると、書き方が少しずつ違います。」右に書き方の違う三つの札。
// 2 「形や調子は、言葉だけでは伝わりきりません。」ピンクの「形がそろわない」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, colors, FigureScene } from "./lib/kit";
import { words } from "./lib/code";

const replies = ["注文 BK-42 の返品について", "返品の相談です (BK-17)", "BK-08 / 領収書の件"];
export default function WordsOnly(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      code={{
        lines: words,
        y: 400,
        fontSize: 30,
        lit: [[0], null, null],
        underlines: [{ line: 0, text: "system", color: colors.violet, beat: 0 }],
      }}
      els={[
        ...replies.map((t, i) => ({
          at: 1,
          x: 1450,
          y: 330 + i * 150,
          node: (
            <Card
              w={640}
              h={104}
              title={i === 0 ? "返ってきた要約" : undefined}
              color={colors.blue}
              size={32}
              lines={[t]}
            />
          ),
        })),
        {
          at: 2,
          x: 1450,
          y: 800,
          node: <Chip text="形がそろわない" color={colors.pink} solid font={34} />,
        },
      ]}
    />
  );
}
