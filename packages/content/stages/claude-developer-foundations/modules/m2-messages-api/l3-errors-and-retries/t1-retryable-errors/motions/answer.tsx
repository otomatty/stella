// 文と動きの対応 (答え。問題の場面を引き継ぐ)
// 0 「答えは B です。」B に緑の○。
// 1 「R52 は、API 全体が一時的に混み合う 529 です。」B に「送り直しの候補」の札。A・C を薄くする。
// 2 「A の 400 は、リクエストの誤りなので、直してから送ります。」A に赤の✕と札。
// 3 「C の 401 は、API キーの誤りなので、キーを直すまで通りません。」C に赤の✕と札。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors } from "./lib/parts";
import { RecordChoices } from "./lib/records";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [0.8, 2.2, 3.2, 3.4]);
  return (
    <Stage>
      <Appear x={960} y={190} amount={1}>
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.ink}>
          時間を置いて送り直すと通ることがあるのは？
        </text>
      </Appear>
      <RecordChoices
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
