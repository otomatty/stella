// 文と動きの対応 (左にコード、右に Claude に届く文章)
// 0 「タグのないプロンプトを、上から順に読んでみます。」1 行目を明るくし、右に「Claude に届く文章」の枠。
// 1 「最初の行には、規約の本文が入ります。」青の枠で規約の 2 行を囲む。
// 2 「本文には、次の手順で申請してください、とあります。」ピンクの枠で申請を求める行を囲む。
// 3 「次の行には、規約だけを根拠に答える、という依頼があります。」2 行目を明るくし、紫の枠で依頼の行を囲む。
// 4 「二つの文は、同じ段落に続けて並んでいます。」枠を消し、2 行をつなぐ線。
// 5 「どこまでが規約か、境目が見えません。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, FigureScene } from "./lib/kit";
import { orderLine, plain, policyLines } from "./lib/code";

const frame = (color: string, h: number) => (
  <rect
    x={-380}
    y={-h / 2}
    width={760}
    height={h}
    rx={12}
    fill="none"
    stroke={color}
    strokeWidth={5}
  />
);
export default function Trace(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      code={{
        lines: plain,
        y: 440,
        fontSize: 30,
        lit: [[0], [0], [0], [1], null, null],
        underlines: [{ line: 0, text: "policy", color: colors.blue, beat: 1 }],
      }}
      els={[
        {
          at: 0,
          x: 1450,
          y: 500,
          node: (
            <Card
              w={800}
              h={320}
              title="Claude に届く文章"
              color={colors.gray}
              titleColor={colors.ink}
              size={32}
              lines={[policyLines[0], policyLines[1], orderLine]}
            />
          ),
        },
        { at: 1, x: 1450, y: 455, out: 2, node: frame(colors.blue, 150) },
        { at: 2, x: 1450, y: 500, out: 3, node: frame(colors.pink, 56) },
        { at: 3, x: 1450, y: 548, out: 4, node: frame(colors.violet, 56) },
        {
          at: 4,
          x: 1450,
          y: 524,
          node: (
            <path
              d="M -400 -40 L -420 -40 L -420 40 L -400 40"
              fill="none"
              stroke={colors.ink}
              strokeWidth={5}
            />
          ),
        },
        {
          at: 5,
          x: 1450,
          y: 810,
          node: (
            <text textAnchor="middle" fontSize={150} fontWeight={700} fill={colors.pink}>
              ?
            </text>
          ),
        },
      ]}
    />
  );
}
