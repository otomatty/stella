// 文と動きの対応 (答え)
// 0 「答えは B です。」B に緑の○。
// 1 「見落とした条件が分かっているので、その単元に戻れます。」B に「条件から戻る先を選ぶ」の札。A・C を薄くする。
// 2 「A は、条件が変わると答えも変わるので、覚えるだけでは足りません。」A に赤の✕と札。
// 3 「C は、見落とした条件が分からないまま、範囲だけを広げます。」C に赤の✕と札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, ReviewChoices } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [0.8, 3.4, 4.2, 3.8]);
  return (
    <Stage>
      <Appear x={960} y={190} amount={1}>
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.ink}>
          設問 31 を間違えたあとの、復習の進め方は？
        </text>
      </Appear>
      <ReviewChoices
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
