// 文と動きの対応 (問題)
// 0 「設問で A を選び、外しました。」上に、設問・選んだ案・正解の行が出る。
// 1 「控えの候補が、3 つあります。」候補 A・B・C が順に出る。
// 2 「最も適切な控えは、どれでしょうか。」問いの文が出る。
//
// 主な矩形 [x, y, 幅, 高さ]: 上の行 [210,150,1500,60]、問いの文 [210,225,1500,60]、候補 [210,330,1500,140]〜[210,670,1500,140]

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Candidates } from "./lib/choices";
import { colors } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 2.4, 2.2]);
  return (
    <Stage>
      <Appear x={960} y={180} amount={progress(at(0), 0, 0.45)}>
        <text textAnchor="middle" fontSize={34} fill={colors.muted}>
          設問は D8・ツールと MCP。選んだ案は A、正解は B でした。
        </text>
      </Appear>
      <Appear x={960} y={265} amount={progress(at(2), 0, 0.45)}>
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.ink}>
          控えとして、最も適切な 1 行は？
        </text>
      </Appear>
      <Candidates amounts={[0, 1, 2].map((i) => progress(at(1), 0.2 + i * 0.55, 0.45))} />
    </Stage>
  );
}
