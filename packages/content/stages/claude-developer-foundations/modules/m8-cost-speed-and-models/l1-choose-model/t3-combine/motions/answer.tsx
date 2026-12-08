// 文と動きの対応 (答え)
// 0 「答えは C です。」C に緑の○。
// 1 「安いモデルが進め、難しい判断だけ強いモデルに聞く形です。」C に「助言を求める」の札。A・B を薄くする。
// 2 「A は、強いモデルが計画して配る、オーケストレーターの形です。」A に赤の✕と「配る形」の札。
// 3 「B は、全件に強いモデルを使うので、費用がかさみます。」B に赤の✕と「費用がかさむ」の札。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, ChoiceList, colors, progress, Stage, useBeats } from "./lib/kit";
import { choices } from "./lib/choices";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1, 3.6, 3.8, 3.4]);
  return (
    <Stage>
      <Appear x={960} y={190} amount={1}>
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.ink}>
          難しい判断だけ強いモデルを使う形は？
        </text>
      </Appear>
      <ChoiceList
        choices={choices}
        answer={2}
        marks={[progress(at(2), 0.1, 0.3), progress(at(3), 0.1, 0.3), progress(at(0), 0, 0.4)]}
        tags={[progress(at(2), 0.3, 0.4), progress(at(3), 0.3, 0.4), progress(at(1), 0.2, 0.4)]}
        dim={[
          progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3)),
          progress(at(1), 0, 0.4) * (1 - progress(at(3), 0, 0.3)),
          0,
        ]}
      />
    </Stage>
  );
}
