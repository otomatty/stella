// 文と動きの対応 (場面 → やりたいこと → 問い。左にロボット、右に 2 つの会話)
// 0 「注文サポートのリポジトリで、Claude Code に開発を手伝ってもらっています。」ロボットとリポジトリ (フォルダー) が出る。
// 1 「きのうの会話では、テストの走らせ方を伝えました。」きのうの会話の枠に、紫の吹き出し。
// 2 「きょうは新しい会話なので、同じことをもう一度伝えています。」きょうの会話の枠に、同じ吹き出し。ピンクの枠で囲む。
// 3 「この約束を、毎回伝えなくても守ってもらいたいと思います。」きょうの吹き出しが消え、ピンクの破線の枠が残る。ロボットの下に緑の札。
// 4 「どう書けばよいでしょうか。」破線の枠の中に疑問の印。
import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import robot from "../assets/art/robot.png";
import { Bubble, bubbleHeight, Chip, Label, Question, TreeRow } from "./lib/parts";
import { Board, colors } from "./lib/shared";

const LINES = ["コミットの前に", "npm test を走らせて"] as const;
const H = bubbleHeight(2, 30);
const COL = [
  { x: 760, label: "きのうの会話" },
  { x: 1300, label: "きょうの会話" },
] as const;

export default function Again({ beats }: MotionProps) {
  return (
    <Board
      beats={beats}
      items={[
        {
          show: 0,
          children: (
            <foreignObject x={110} y={330} width={440} height={440}>
              <Img src={robot} alt="" style={{ display: "block", width: 440, height: 440 }} />
            </foreignObject>
          ),
        },
        {
          show: 0,
          children: (
            <Label x={330} y={790} text="Claude Code" anchor="middle" color={colors.muted} />
          ),
        },
        { show: 0, children: <TreeRow x={110} y={170} depth={0} name="order-support/" dir /> },
        ...COL.map((c, i) => ({
          show: i + 1,
          children: (
            <g>
              <rect x={c.x} y={250} width={440} height={520} rx={24} fill={colors.soft} />
              <Label x={c.x + 220} y={312} text={c.label} anchor="middle" font={30} />
            </g>
          ),
        })),
        {
          show: 1,
          delay: 0.3,
          children: (
            <Bubble
              x={COL[0].x + 30}
              y={360}
              w={380}
              lines={LINES}
              fill={colors.violet}
              font={30}
            />
          ),
        },
        {
          show: 2,
          delay: 0.3,
          hide: 3,
          ring: { box: [COL[1].x + 30, 360, 380, H], from: 2, to: 3 },
          children: (
            <Bubble
              x={COL[1].x + 30}
              y={360}
              w={380}
              lines={LINES}
              fill={colors.violet}
              font={30}
            />
          ),
        },
        {
          show: 3,
          children: (
            <rect
              x={COL[1].x + 30}
              y={360}
              width={380}
              height={H}
              rx={18}
              fill="none"
              stroke={colors.pink}
              strokeWidth={5}
              strokeDasharray="14 10"
            />
          ),
        },
        { show: 3, children: <Chip x={330} y={850} text="約束を守る" fill={colors.green} /> },
        { show: 4, children: <Question x={COL[1].x + 220} y={360 + H / 2} /> },
      ]}
    />
  );
}
