// 文と動きの対応 (時間の軸だけの図)
// 0 「返事を待つ時間は、2 つの時点で測れます。」軸と、送信・最初のトークン・出力の終わりの 3 つの印。
// 1 「1 つは、最初のトークンが出るまでの時間です。」送信から最初のトークンまでを青い括りで囲む。
// 2 「もう 1 つは、プロンプトを送ってから出力が終わるまでの時間です。」送信から出力の終わりまでを紫の括りで囲む。
// 以下は term の文 (部品の beats には入らない): 遅延、TTFT。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Chip, colors, progress, Stage, useBeats } from "./lib/kit";

const X0 = 260;
const X1 = 900;
const X2 = 1660;
const AXIS_Y = 520;

function Tick({ x, label, amount }: { x: number; label: string; amount: number }) {
  return (
    <Appear x={x} y={AXIS_Y} amount={amount}>
      <circle r={16} fill={colors.ink} />
      <text y={64} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.ink}>
        {label}
      </text>
    </Appear>
  );
}

export default function Measure({ beats }: MotionProps) {
  const at = useBeats(beats);
  const line = progress(at(0), 0, 0.6);
  const b1 = progress(at(1), 0, 0.5);
  const b2 = progress(at(2), 0, 0.5);
  return (
    <Stage>
      <line
        x1={X0}
        y1={AXIS_Y}
        x2={X0 + (X2 - X0) * line}
        y2={AXIS_Y}
        stroke={colors.ink}
        strokeWidth={6}
        strokeLinecap="round"
      />
      <Tick x={X0} label="送信" amount={progress(at(0), 0.2, 0.4)} />
      <Tick x={X1} label="最初のトークン" amount={progress(at(0), 0.4, 0.4)} />
      <Tick x={X2} label="出力の終わり" amount={progress(at(0), 0.6, 0.4)} />
      <g opacity={b1}>
        <path
          d={`M ${X0} ${AXIS_Y - 50} V ${AXIS_Y - 80} H ${X1} V ${AXIS_Y - 50}`}
          fill="none"
          stroke={colors.first}
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <Chip
        x={(X0 + X1) / 2}
        y={AXIS_Y - 150}
        lines={["最初のトークンまで"]}
        fill={colors.first}
        font={32}
        amount={b1}
      />
      <g opacity={b2}>
        <path
          d={`M ${X0} ${AXIS_Y + 150} V ${AXIS_Y + 180} H ${X2} V ${AXIS_Y + 150}`}
          fill="none"
          stroke={colors.rest}
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <Chip
        x={(X0 + X2) / 2}
        y={AXIS_Y + 250}
        lines={["出力が終わるまで"]}
        fill={colors.rest}
        font={32}
        amount={b2}
      />
    </Stage>
  );
}
