// 文と動きの対応 (2 つの札を並べる)
// 0 「R17 は、成功した応答に、止まった理由が付いています。」左の札 (紫の見出し stop_reason、R17、1 行目「成功した応答」)。
// 1 「R24 は、失敗したリクエストに、エラーの内容が付いています。」右の札 (赤の見出し HTTP のエラー、R24、1 行目「エラーの内容」)。
// 2 「stop_reason は、値ごとに扱いを分けます。」左の札に 2 行目「値ごとに扱う」。
// 3 「HTTP のエラーは、stop_reason とは別に扱います。」右の札に 2 行目「別に扱う」。
//
// 主な矩形 [x, y, 幅, 高さ]: 左の札 [140,250,740,440]、右の札 [1040,250,740,440]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, MONO, Pill } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

function Card({
  x,
  color,
  title,
  order,
  rows,
  amounts,
}: {
  x: number;
  color: string;
  title: string;
  order: string;
  rows: readonly string[];
  amounts: readonly number[];
}) {
  return (
    <g transform={`translate(${x} 250)`}>
      <Appear x={370} y={220} amount={amounts[0]}>
        <g transform="translate(-370 -220)">
          <rect
            width={740}
            height={440}
            rx={22}
            fill="white"
            stroke={colors.gray}
            strokeWidth={4}
          />
          <path d="M 0 96 V 22 Q 0 0 22 0 H 718 Q 740 0 740 22 V 96 Z" fill={color} />
          <text x={36} y={64} fontSize={38} fontWeight={700} fontFamily={MONO} fill="white">
            {title}
          </text>
          <Pill x={650} y={48} text={order} font={26} fill="white" color={color} mono />
          <text x={40} y={196} fontSize={40} fontWeight={600} fill={colors.ink}>
            {rows[0]}
          </text>
        </g>
      </Appear>
      <Appear x={370} y={330} amount={amounts[1]}>
        <g transform="translate(-370 -330)">
          <path d="M 40 262 H 700" stroke={colors.gray} strokeWidth={4} />
          <text x={40} y={350} fontSize={40} fontWeight={600} fill={color}>
            {rows[1]}
          </text>
        </g>
      </Appear>
    </g>
  );
}

export default function Split({ beats }: MotionProps) {
  const at = useBeats(beats, [1, 1, 1, 1]);
  return (
    <Stage>
      <Card
        x={140}
        color={colors.stop}
        title="stop_reason"
        order="R17"
        rows={["成功した応答", "値ごとに扱う"]}
        amounts={[progress(at(0), 0, 0.5), progress(at(2), 0, 0.5)]}
      />
      <Card
        x={1040}
        color={colors.error}
        title="HTTP のエラー"
        order="R24"
        rows={["エラーの内容", "別に扱う"]}
        amounts={[progress(at(1), 0, 0.5), progress(at(3), 0, 0.5)]}
      />
    </Stage>
  );
}
