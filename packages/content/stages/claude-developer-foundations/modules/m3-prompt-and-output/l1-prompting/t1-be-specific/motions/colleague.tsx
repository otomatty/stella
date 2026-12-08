// 文と動きの対応 (指示の札から、同僚と Claude へ)
// 0 「書いた指示は、事情を知らない同僚に見せます。」指示の札と同僚の札。矢印。
// 1 「同僚が、そのとおりに書けるかを確かめます。」「書ける?」の札。
// 2 「同僚が迷うなら、Claude も迷います。」ピンクの「迷う」の札が同僚と Claude に付く。
// 3 「迷う点は、指示に書き足します。」指示の札に「足す」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, colors, FigureScene } from "./lib/kit";

export default function Colleague(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      els={[
        {
          at: 0,
          x: 520,
          y: 480,
          node: (
            <Card
              w={720}
              h={230}
              title="書いた指示"
              color={colors.violet}
              size={34}
              lines={["読み上げに使うので、", "読めない「…」は使わない。"]}
            />
          ),
        },
        {
          at: 0,
          x: 1380,
          y: 480,
          node: <Chip text="事情を知らない同僚" color={colors.blue} solid font={34} />,
        },
        {
          at: 1,
          x: 1380,
          y: 330,
          node: <Chip text="そのとおりに書ける?" color={colors.blue} font={32} />,
        },
        { at: 2, x: 1380, y: 640, node: <Chip text="迷う" color={colors.pink} solid font={34} /> },
        {
          at: 2,
          x: 1380,
          y: 780,
          node: <Chip text="Claude も迷う" color={colors.violet} solid font={34} />,
        },
        {
          at: 3,
          x: 520,
          y: 720,
          node: <Chip text="迷う点を書き足す" color={colors.pink} font={32} />,
        },
      ]}
      arrows={[
        { at: 0, from: { x: 890, y: 480 }, to: { x: 1130, y: 480 }, color: colors.violet },
        { at: 3, from: { x: 520, y: 665 }, to: { x: 520, y: 625 }, color: colors.pink },
      ]}
    />
  );
}
