// 文と動きの対応 (確かめる表)
// 0 「置き分けたら、同じ問い合わせで案内を確かめます。」「改訂前」「改訂後」の見出しと、二つのメモの行、四つの点線の枠。
// 1 「特例のあるメモでは、特例がその注文だけに案内されるかを見ます。」1 行目をピンクの枠で囲む。
// 2 「特例のないメモでも、いつもの七日で案内できるかを見ます。」枠が 2 行目へ移る。
// 3 「改訂前と改訂後を、同じ条件で比べます。」二つの見出しをピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, Chip, colors, FigureScene } from "./lib/kit";

const frame = (w: number, h: number) => (
  <rect
    x={-w / 2}
    y={-h / 2}
    width={w}
    height={h}
    rx={22}
    fill="none"
    stroke={colors.pink}
    strokeWidth={6}
  />
);
const cell = <Card w={440} h={140} color={colors.gray} dashed size={30} lines={["案内を見る"]} />;
export default function Check(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      els={[
        {
          at: 0,
          x: 1000,
          y: 260,
          node: <Chip text="改訂前" color={colors.violet} solid font={34} />,
        },
        {
          at: 0,
          x: 1500,
          y: 260,
          node: <Chip text="改訂後" color={colors.violet} solid font={34} />,
        },
        {
          at: 0,
          x: 330,
          y: 470,
          node: <Chip text="特例のあるメモ" color={colors.blue} solid font={34} />,
        },
        {
          at: 0,
          x: 330,
          y: 700,
          node: <Chip text="特例のないメモ" color={colors.blue} solid font={34} />,
        },
        { at: 0, x: 1000, y: 470, node: cell },
        { at: 0, x: 1500, y: 470, node: cell },
        { at: 0, x: 1000, y: 700, node: cell },
        { at: 0, x: 1500, y: 700, node: cell },
        { at: 1, x: 955, y: 470, out: 2, node: frame(1620, 190) },
        { at: 2, x: 955, y: 700, out: 3, node: frame(1620, 190) },
        { at: 3, x: 1250, y: 260, node: frame(780, 100) },
      ]}
    />
  );
}
