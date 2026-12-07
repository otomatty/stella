// 文と動きの対応 (答え)
// 0 「答えは B です。」B に緑の○。
// 1 「R32 は、HTTP が成功で、上限に届いて止まっています。」B に「max_tokens を見直す」の札。A・C を薄くする。
// 2 「A は、一時的な混雑のエラーなので、送り直しの候補です。」A に赤の✕と「送り直しの候補」の札。
// 3 「C は、答えを自然に終えた応答なので、直す点がありません。」C に赤の✕と「直す点なし」の札。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors } from "./lib/parts";
import { RecordChoices } from "./lib/records";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [0.8, 1.6, 2.2, 2.2]);
  return (
    <Stage>
      <Appear x={960} y={190} amount={1}>
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.ink}>
          送り直しでは直らず、max_tokens を見直す記録は？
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
