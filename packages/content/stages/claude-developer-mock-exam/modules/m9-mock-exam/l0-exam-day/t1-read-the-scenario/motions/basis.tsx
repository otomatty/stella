// 文と動きの対応 (根拠を言う)
// 0 「選んだ根拠は、問題文の条件と結び付けて言います。」条件の箱と A の箱が出る。
// 1 「条件は、お客さんが返事を待っていることです。」条件の箱に枠。
// 2 「A は、届いた分から順に出せます。」A の箱に枠。
// 3 「だから、お客さんを待たせない A を選びます。」2 つの箱を矢印でつなぎ、「に合う」の札。
//
// 主な矩形 [x, y, 幅, 高さ]: 条件の箱 [160,380,640,200]、A の箱 [1120,380,640,200]、矢印 y=480。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Pill } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

function Box({
  x,
  label,
  text,
  fill,
  amount,
  frame,
}: {
  x: number;
  label: string;
  text: string;
  fill: string;
  amount: number;
  frame: number;
}) {
  return (
    <Appear x={x} y={480} amount={amount}>
      <rect x={-320} y={-100} width={640} height={200} rx={24} fill={fill} />
      <rect
        x={-328}
        y={-108}
        width={656}
        height={216}
        rx={28}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={frame}
      />
      <text y={-34} textAnchor="middle" fontSize={28} fontWeight={600} fill="white">
        {label}
      </text>
      <text y={36} textAnchor="middle" fontSize={40} fontWeight={700} fill="white">
        {text}
      </text>
    </Appear>
  );
}

export default function Basis({ beats }: MotionProps) {
  const at = useBeats(beats, [2.2, 1.8, 1.4, 2.2]);
  const draw = progress(at(3), 0, 0.8);
  return (
    <Stage>
      <Box
        x={480}
        label="問題文の条件"
        text="お客さんが待っている"
        fill={colors.cond}
        amount={progress(at(0), 0.2, 0.5)}
        frame={progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.2))}
      />
      <Box
        x={1440}
        label="選択肢 A"
        text="届いた分から出せる"
        fill={colors.option}
        amount={progress(at(0), 0.7, 0.5)}
        frame={progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.2))}
      />
      <g opacity={Math.min(1, draw * 6)}>
        <path
          d={`M 810 480 H ${810 + 260 * draw}`}
          stroke={colors.ink}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <path
          d="M 1058 468 L 1080 480 L 1058 492"
          fill="none"
          stroke={colors.ink}
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={draw > 0.97 ? 1 : 0}
        />
      </g>
      <Pill x={945} y={410} text="に合う" fill="white" amount={progress(at(3), 0.5, 0.4)} />
    </Stage>
  );
}
