// 文と動きの対応 (答え)
// 0 「答えは A です。」A に緑の ○。
// 1 「Bedrock では、中身を base64 で渡す方法だけが使えます。」A のまま。
// 2 「B は、Files API が使えないので、違います。」B に赤の ✕。
// 3 「C は、url の渡し方も使えないので、違います。」C に赤の ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, Choices, progress, Stage, useBeats } from "./lib/kit";
import { choices, rows } from "./lib/quiz-data";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 3.6, 3.0, 3.2]);
  return (
    <Stage>
      <CaseCard title="移す前の記録" rows={rows} />
      <Choices
        items={choices}
        font={26}
        answer={progress(at(0), 0, 0.4)}
        rejects={[0, progress(at(2), 1.6, 0.4), progress(at(3), 1.6, 0.4)]}
      />
    </Stage>
  );
}
