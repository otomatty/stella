// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// 0 「注文サポートのリポジトリで、毎週、在庫レポートを作っています。」ロボット (Claude) と「在庫レポート」の札、空の会話の枠。
// 1 「作るたびに、集計の順序と報告の書式を、会話に貼っています。」会話の枠に、青い手順の紙が 3 枚、順に貼られる。
// 2 「この手順を、貼らなくても使えるようにしたいと思います。」貼った紙が薄くなり、ロボットの横に手順の紙が 1 枚出る。
// 3 「ただし、在庫と関係のない作業には、手順を届けたくありません。」「配送先の修正」「返品の文面」の札と、紙からの矢印に赤い ✕。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
//
// 主な矩形 [x, y, 幅, 高さ]: 会話の枠 [770,250,380,400]、ロボット [1240,240,520,520]。
import type { MotionProps } from "../../../../../../../remotion/motions";
import robot from "../assets/art/robot.png";
import { Arrow, colors, Pill, QuestionMark, Robot, Sheet, XMark } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 4.4, 2.8, 3.6, 1.6]);
  const pasted = [0, 1, 2].map((i) => ({ id: i, amount: progress(at(1), 0.3 + i * 1.0, 0.5) }));
  const dim = progress(at(2), 0, 0.5);
  return (
    <Stage>
      <Robot src={robot} x={1500} y={500} size={560} amount={progress(at(0), 0, 0.5)} />
      <Pill x={1500} y={830} text="在庫レポート" font={36} amount={progress(at(0), 0.5, 0.4)} />
      <Appear x={960} y={450} amount={progress(at(0), 0.3, 0.5)}>
        <rect
          x={-190}
          y={-200}
          width={380}
          height={400}
          rx={24}
          fill="white"
          stroke={colors.gray}
          strokeWidth={6}
        />
        <text y={-150} textAnchor="middle" fontSize={34} fontWeight={600} fill={colors.ink}>
          会話
        </text>
      </Appear>
      {pasted.map(({ id: i, amount }) => (
        <Sheet
          key={i}
          x={850 + i * 100}
          y={470 + i * 20}
          w={150}
          h={190}
          rows={3}
          amount={amount}
          opacity={1 - dim * 0.75}
        />
      ))}
      <Sheet x={1260} y={780} w={150} h={190} rows={3} amount={progress(at(2), 0.3, 0.5)} />
      <Pill x={520} y={760} text="配送先の修正" font={34} amount={progress(at(3), 0, 0.4)} />
      <Pill x={880} y={900} text="返品の文面" font={34} amount={progress(at(3), 0.3, 0.4)} />
      <Arrow from={{ x: 1170, y: 760 }} to={{ x: 660, y: 770 }} draw={progress(at(3), 0.5, 0.5)} />
      <Arrow from={{ x: 1190, y: 850 }} to={{ x: 1000, y: 890 }} draw={progress(at(3), 0.8, 0.4)} />
      <XMark x={915} y={765} amount={progress(at(3), 1.2, 0.3)} />
      <XMark x={1095} y={870} amount={progress(at(3), 1.4, 0.3)} />
      <QuestionMark x={1000} y={250} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
