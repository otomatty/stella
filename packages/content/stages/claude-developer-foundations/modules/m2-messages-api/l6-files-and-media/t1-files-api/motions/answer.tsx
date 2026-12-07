// 文と動きの対応 (答え)
// 0 「答えは A です。」A に緑の ○。
// 1 「一度上げれば、file_id で何度でも指せます。」A のまま。
// 2 「PDF は document ブロックでそのまま渡せるので、B は違います。」B に赤の ✕、薄くする。
// 3 「C は、上げ直すと送り直しと同じ手間なので、違います。」C に赤の ✕、薄くする。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CaseCard, Choices, progress, Stage, useBeats } from "./lib/kit";
import { choices, rows } from "./lib/quiz-data";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 2.6, 4.0, 4.0]);
  return (
    <Stage>
      <CaseCard title="いまの送り方" rows={rows} />
      <Choices
        items={choices}
        answer={progress(at(0), 0, 0.4)}
        rejects={[0, progress(at(2), 1.8, 0.4), progress(at(3), 1.8, 0.4)]}
      />
    </Stage>
  );
}
