// 文と動きの対応 (effort の 5 段階)
// 0 「effort の値は、ロー、ミディアム、ハイ、エックスハイ、マックスの 5 段階です。」5 枚の札が左から順に出る。
// 1 「下げるほど速く安くなり、上げるほど深く取り組みます。」札の上に左右の矢印。左に「速く安く」、右に「深く」。
// 2 「Claude Opus 5.5 と Claude Haiku 5.5 の既定は、ミディアムです。」medium の札をピンクの枠で囲み、下に「既定」の札。
// 3 「ほかの多くのモデルの既定は、ハイです。」high の札をピンクの枠で囲み、下に「既定」の札。
// 4 「既定の値を書くことは、effort を省くのと同じです。」下に「書く = 省く」の札。
//
// 主な矩形 [x, y, 幅, 高さ]: 札 [140,430,300,120] ほか 4 枚 (x=500・860・1220・1580)、矢印 y=320。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, Card, colors, Pill, progress, Stage, useBeats } from "./lib/kit";

const LEVELS = ["low", "medium", "high", "xhigh", "max"];
const X = (i: number) => 300 + i * 330;

export default function Levels({ beats }: MotionProps) {
  const at = useBeats(beats, [5, 3.4, 3.6, 2.4, 3.2]);
  const mediumFrame = progress(at(2), 0.2, 0.3) * (1 - progress(at(3), 0, 0.3));
  const highFrame = progress(at(3), 0.2, 0.3) * (1 - progress(at(4), 0, 0.3));
  return (
    <Stage>
      {LEVELS.map((level, i) => (
        <Card
          key={level}
          x={X(i)}
          y={480}
          w={290}
          h={120}
          lines={[level]}
          font={40}
          mono
          color={colors.speed}
          amount={progress(at(0), i * 0.7, 0.4)}
          frame={i === 1 ? mediumFrame : i === 2 ? highFrame : 0}
        />
      ))}
      <Arrow x1={X(2) - 200} y1={330} x2={X(0) - 120} y2={330} draw={progress(at(1), 0, 0.6)} />
      <Arrow x1={X(2) + 200} y1={330} x2={X(4) + 120} y2={330} draw={progress(at(1), 0.8, 0.6)} />
      <Pill
        x={X(0)}
        y={250}
        text="速く安く"
        font={36}
        fill={colors.cost}
        color="white"
        amount={progress(at(1), 0.5, 0.4)}
      />
      <Pill
        x={X(4)}
        y={250}
        text="深く取り組む"
        font={36}
        fill={colors.power}
        color="white"
        amount={progress(at(1), 1.3, 0.4)}
      />
      <Pill x={X(1)} y={640} text="既定" font={34} amount={progress(at(2), 0.2, 0.4)} />
      <Appear x={X(1)} y={730} amount={progress(at(2), 0.4, 0.4)}>
        <text textAnchor="middle" fontSize={30} fontWeight={600} fill={colors.ink}>
          Opus 5.5 と Haiku 5.5
        </text>
      </Appear>
      <Pill x={X(2)} y={640} text="既定" font={34} amount={progress(at(3), 0.2, 0.4)} />
      <Appear x={X(2)} y={730} amount={progress(at(3), 0.4, 0.4)}>
        <text textAnchor="middle" fontSize={30} fontWeight={600} fill={colors.ink}>
          ほかの多くのモデル
        </text>
      </Appear>
      <Appear x={960} y={880} amount={progress(at(4), 0, 0.45)}>
        <rect x={-380} y={-45} width={760} height={90} rx={16} fill={colors.pale} />
        <text x={-340} y={11} fontSize={34} fontWeight={600} fill={colors.ink}>
          effort を既定の値にする
        </text>
        <text x={110} y={11} fontSize={34} fontWeight={700} fill={colors.ink}>
          = 省く
        </text>
      </Appear>
    </Stage>
  );
}
