// 文と動きの対応 (quiz の続き)
// 0 「答えは A です。」A に緑の ○。
// 1 「PreToolUse のフックなら、実行の前に、終了コード 2 で止められます。」枠の下に PreToolUse のフックの札、間に赤の ✕。
// 2 「CLAUDE.md の約束は、必ず守られる設定ではないので、B は違います。」B に赤の ✕。
// 3 「PostToolUse は、実行のあとに動くので、C は違います。」C に赤の ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CallCard } from "./lib/call-card";
import { Choices } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";
import { ITEMS } from "./lib/quiz-items";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [0.9, 3.6, 3.4, 3]);
  return (
    <Stage>
      <CallCard hook={progress(at(1), 0.1, 0.4)} stop={progress(at(1), 0.7, 0.3)} />
      <Choices
        items={ITEMS}
        answerIndex={0}
        answer={progress(at(0), 0, 0.4)}
        rejects={[0, progress(at(2), 0.5, 0.4), progress(at(3), 0.4, 0.4)]}
      />
    </Stage>
  );
}
