// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// 0 「注文サポートに、とても長い返品規約を渡しています。」ロボットと長い規約のシートが出る。
// 1 「利用者が、返品はいつまでできるのかと尋ねました。」利用者と青の吹き出しが出る。
// 2 「Claude の答えが、規約のどこに基づくのかを確かめたいと思います。」点線の答えの札と、規約へ伸びる点線の矢印が出る。
// 3 「どうすればよいでしょうか。」点線の矢印の上に「?」が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Bubble, colors, Customer, Question, Robot, Sheet } from "./lib/kit";
import { clauses } from "./lib/clauses";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [2.8, 2.6, 3.6, 1.6]);
  const ghost = progress(at(2), 0, 0.4);
  return (
    <Stage>
      <Appear x={330} y={640} amount={progress(at(0), 0, 0.45)}>
        <Robot size={440} />
        <text y={250} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.violet}>
          注文サポート
        </text>
      </Appear>
      <Appear x={1100} y={400} amount={progress(at(0), 0.3, 0.45)}>
        <Sheet width={800} title="返品規約 (とても長い)" rows={clauses.map((text) => ({ text }))} />
      </Appear>
      <Appear x={1560} y={760} amount={progress(at(1), 0, 0.45)}>
        <Customer size={340} />
      </Appear>
      <Appear x={1560} y={560} amount={progress(at(1), 0.3, 0.45)}>
        <Bubble width={520} lines={["返品は、いつまで", "できますか"]} />
      </Appear>
      <Appear x={700} y={800} amount={ghost}>
        <rect
          x={-170}
          y={-50}
          width={340}
          height={100}
          rx={16}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          strokeDasharray="12 10"
        />
        <text y={12} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.muted}>
          30 日以内です
        </text>
      </Appear>
      <g opacity={ghost}>
        <path
          d="M 870 780 C 1000 780 1000 660 1060 560"
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
          strokeDasharray="12 10"
          strokeLinecap="round"
        />
      </g>
      <Appear x={1010} y={700} amount={progress(at(3), 0, 0.4)}>
        <Question />
      </Appear>
    </Stage>
  );
}
