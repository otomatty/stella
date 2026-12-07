// 文と動きの対応 (左に設問のカード、右にメモの枠。用語の文 (ドリル) は部品の beats に入らない)
// 0 「ドリルで、注文サポートの設問を 1 問解きました。」設問のカードの枠と分野の札、問いの文と選択肢 A・B・C が出る。
// 1 「私は A を選びましたが、外れました。」A に赤の✕。
// 2 「正解は B でした。」B に緑の○。
// 3 「次は外さないよう、何かを書き留めたいと思います。」右に、「メモ」と書いたピンクの破線の枠が出る。
// 4 「何を書き留めればよいでしょうか。」破線の枠の中にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 設問のカード [100,190,1000,550]、選択肢 [130,350,840,100]〜[130,590,840,100]、破線の枠 [1250,350,560,340]

import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors } from "./lib/parts";
import { QuestionCard } from "./lib/question-card";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 2.0, 1.6, 3.0, 1.8]);
  return (
    <Stage>
      <QuestionCard
        frame={progress(at(0), 0, 0.4)}
        body={progress(at(0), 0.3, 0.5)}
        cross={progress(at(1), 0, 0.4)}
        check={progress(at(2), 0, 0.4)}
      />
      <Appear x={1530} y={520} amount={progress(at(3), 0, 0.5)}>
        <rect
          x={-280}
          y={-170}
          width={560}
          height={340}
          rx={18}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          strokeDasharray="12 10"
        />
        <text y={-95} textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.muted}>
          メモ
        </text>
        <text
          y={85}
          textAnchor="middle"
          fontSize={150}
          fontWeight={700}
          fill={colors.accent}
          opacity={progress(at(4), 0, 0.4)}
        >
          ?
        </text>
      </Appear>
    </Stage>
  );
}
