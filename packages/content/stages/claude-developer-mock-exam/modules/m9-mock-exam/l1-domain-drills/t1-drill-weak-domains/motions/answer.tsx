// 文と動きの対応 (答え)
// 0 「答えは B です。」B に緑の○。
// 1 「B は、選んだ A と、場面の事実がそろっています。」B に緑の札。A・C を薄くする。
// 2 「A は、採った案に、正解の B を書いています。」A に赤の✕と札。
// 3 「C は、苦手という感想で、確かめる条件がありません。」C に赤の✕と札。
//
// 主な矩形 [x, y, 幅, 高さ]: 候補 [210,330,1500,140]〜[210,670,1500,140]

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Candidates } from "./lib/choices";
import { colors } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 2.8, 2.8, 3.4]);
  const dimA = progress(at(1), 0, 0.4);
  return (
    <Stage>
      <Appear x={960} y={180} amount={1}>
        <text textAnchor="middle" fontSize={34} fill={colors.muted}>
          設問は D8・ツールと MCP。選んだ案は A、正解は B でした。
        </text>
      </Appear>
      <Appear x={960} y={265} amount={1}>
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.ink}>
          控えとして、最も適切な 1 行は？
        </text>
      </Appear>
      <Candidates
        marks={[progress(at(2), 0.1, 0.3), progress(at(0), 0, 0.4), progress(at(3), 0.1, 0.3)]}
        tags={[progress(at(2), 0.3, 0.4), progress(at(1), 0.2, 0.4), progress(at(3), 0.3, 0.4)]}
        dim={[dimA * (1 - progress(at(2), 0, 0.3)), 0, dimA * (1 - progress(at(3), 0, 0.3))]}
      />
    </Stage>
  );
}
