// 文と動きの対応 (答え)
// 0 「答えは B です。」B に緑の○。
// 1 「effort を low にすると、かける量が下がります。」B に「かける量を下げる」の札。A・C を薄くする。
// 2 「A は、Claude Haiku 5.5 の既定と同じなので、変わりません。」A に赤の✕と「既定と同じ」の札。
// 3 「C は、上限に届いた応答が途中で切れるので違います。」C に赤の✕と「途中で切れる」の札。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, ChoiceList, colors, progress, Stage, useBeats } from "./lib/kit";
import { choices } from "./lib/choices";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1, 3.4, 3, 2.8]);
  return (
    <Stage>
      <Appear x={960} y={190} amount={1}>
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.ink}>
          費用をもう少し下げる。評価で試す設定は？
        </text>
      </Appear>
      <ChoiceList
        choices={choices}
        answer={1}
        marks={[progress(at(2), 0.1, 0.3), progress(at(0), 0, 0.4), progress(at(3), 0.1, 0.3)]}
        tags={[progress(at(2), 0.3, 0.4), progress(at(1), 0.2, 0.4), progress(at(3), 0.3, 0.4)]}
        dim={[
          progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3)),
          0,
          progress(at(1), 0, 0.4) * (1 - progress(at(3), 0, 0.3)),
        ]}
      />
    </Stage>
  );
}
