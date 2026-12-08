// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// 0 「利用者が、返品の期限と送料を尋ねました。」利用者と青の吹き出しが出る。
// 1 「注文サポートの答えには、説明が 2 つ入っています。」青の説明のカードが 2 枚出る。
// 2 「1 つ目は規約の第 2 条にあり、2 つ目はどこにもありません。」規約のシートが出て、1 枚目から第 2 条へ橙の線が伸びる。2 枚目からは点線がシートの外へ伸びる。
// 3 「規約に根拠のある説明だけを、利用者に見せたいと思います。」下に点線の利用者の画面と、1 枚目だけの薄い写しが出る。
// 4 「どうすればよいでしょうか。」利用者の画面の上に「?」が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Bubble, Card, colors, Customer, Question, Sheet } from "./lib/kit";
import { claimLines, clauses } from "./lib/data";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [2.6, 2.6, 3.8, 3.4, 1.6]);
  const link = progress(at(2), 0, 0.5);
  const screen = progress(at(3), 0, 0.4);
  return (
    <Stage>
      <Appear x={240} y={600} amount={progress(at(0), 0, 0.45)}>
        <Customer size={320} />
      </Appear>
      <Appear x={330} y={400} amount={progress(at(0), 0.3, 0.45)}>
        <Bubble width={520} lines={["返品の期限と送料を", "教えてください"]} />
      </Appear>
      {[0, 1].map((i) => (
        <Appear key={i} x={900} y={260 + i * 150} amount={progress(at(1), i * 0.4, 0.45)}>
          <Card width={520} lines={claimLines(i)} font={32} fill={colors.blue} textColor="white" />
        </Appear>
      ))}
      <Appear x={1560} y={330} amount={progress(at(2), 0, 0.45)}>
        <Sheet width={560} title="返品規約" rows={clauses.map((text) => ({ text }))} />
      </Appear>
      <path
        d={`M 1160 260 L ${1160 + 120 * link} ${260 + 36 * link}`}
        stroke={colors.amber}
        strokeWidth={6}
        strokeLinecap="round"
        opacity={link}
      />
      <path
        d="M 1160 410 L 1260 470"
        stroke={colors.accent}
        strokeWidth={5}
        strokeDasharray="12 10"
        strokeLinecap="round"
        opacity={link}
      />
      <Appear x={1280} y={490} amount={link}>
        <Question size={26} />
      </Appear>
      <Appear x={1000} y={790} amount={screen}>
        <rect
          x={-330}
          y={-120}
          width={660}
          height={240}
          rx={20}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          strokeDasharray="12 10"
        />
        <text x={-300} y={-76} fontSize={26} fill={colors.muted}>
          利用者の画面
        </text>
        <g opacity={0.35}>
          <Card width={440} lines={claimLines(0)} font={30} fill={colors.blue} textColor="white" />
        </g>
      </Appear>
      <Appear x={1000} y={640} amount={progress(at(4), 0, 0.4)}>
        <Question />
      </Appear>
    </Stage>
  );
}
