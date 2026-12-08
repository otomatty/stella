// 文と動きの対応 (3 つの会話の枠)
// 0 「新しい会話を始めるたびに、このファイルが読み込まれます。」きょうの会話の枠と、紫の CLAUDE.md の札。
// 1 「きのうの会話にも、あしたの会話にも、同じ約束が届きます。」ほかの 2 つの枠にも、同じ札。
// 2 「テストの走らせ方を、伝え直す必要はありません。」きょうの枠に灰色の吹き出しが出て、赤の✕で打ち消す。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Bubble, Chip, Cross, Label } from "./lib/parts";
import { Board, colors } from "./lib/shared";

const COLS = [
  { x: 120, label: "きのうの会話", show: 1 },
  { x: 690, label: "きょうの会話", show: 0 },
  { x: 1260, label: "あしたの会話", show: 1 },
] as const;

export default function Reads({ beats }: MotionProps) {
  return (
    <Board
      beats={beats}
      items={[
        ...COLS.flatMap((c) => [
          {
            show: c.show,
            children: (
              <g>
                <rect x={c.x} y={260} width={540} height={520} rx={24} fill={colors.soft} />
                <Label x={c.x + 270} y={326} text={c.label} anchor="middle" font={32} />
              </g>
            ),
          },
          {
            show: c.show,
            delay: 0.4,
            children: (
              <Chip x={c.x + 270} y={420} text="CLAUDE.md" fill={colors.violet} mono font={30} />
            ),
          },
        ]),
        {
          show: 2,
          dim: { from: 2, level: 0.5 },
          children: (
            <Bubble
              x={COLS[1].x + 60}
              y={520}
              w={420}
              lines={["コミットの前に", "npm test を走らせて"]}
              fill={colors.gray}
              ink={colors.ink}
              font={30}
            />
          ),
        },
        { show: 2, delay: 0.4, children: <Cross x={COLS[1].x + 470} y={520} s={22} /> },
      ]}
    />
  );
}
