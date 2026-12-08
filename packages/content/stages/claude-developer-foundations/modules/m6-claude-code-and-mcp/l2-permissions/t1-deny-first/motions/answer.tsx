// 文と動きの対応 (quiz の続き)
// 0 「答えは B です。」B に緑の ○。
// 1 「確認のルールは、許可より先に照合されるので、その場で確認が出ます。」確認の段をピンクの枠で囲み、印が確認の段で止まって ? になる。
// 2 「許可のほうが細かくても、順番は変わらないので、A は違います。」A に赤の ✕。許可の段をピンクの枠で囲む。
// 3 「C は、ルールが重なっても、順番どおりに判定されるので違います。」C に赤の ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CommandTag, Gates, gateY, Token } from "./lib/gates";
import { Choices } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";
import { ITEMS } from "./lib/quiz-items";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [0.9, 3, 3.2, 3]);
  const move = progress(at(1), 0.3, 0.7);
  const askFocus = progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.3));
  const allowFocus = progress(at(2), 0.2, 0.3) * (1 - progress(at(3), 0, 0.3));
  return (
    <Stage>
      <Gates
        cx={560}
        w={900}
        rules={["", "Bash(git push *)", "Bash(git push origin main)"]}
        focus={[0, askFocus, allowFocus]}
        link={1}
      />
      <CommandTag text="git push origin main" x={560} />
      {at(1) > 0 ? (
        <Token x={60} y={100 + (gateY(1) - 100) * move} state={move >= 1 ? "ask" : "run"} />
      ) : null}
      <Choices
        items={ITEMS}
        answerIndex={1}
        answer={progress(at(0), 0, 0.4)}
        rejects={[progress(at(2), 0.5, 0.4), 0, progress(at(3), 0.3, 0.4)]}
      />
    </Stage>
  );
}
