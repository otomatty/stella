// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは C です。」C に緑の○。
// 1 「手順の数を、前もって決められないので、エージェントが向きます。」下の札をピンクの枠で囲む。
// 2 「毎回同じ段ではないので、A は違います。」A に赤の✕。
// 3 「種類で分けても、中の手順は決まらないので、B は違います。」B に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/choices";
import { CaseView, choiceItems } from "./lib/case";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.0, 4.4, 3.2, 4.2]);
  return (
    <Stage>
      <CaseView frame={progress(at(1), 0.3, 0.4)} />
      <Choices
        items={choiceItems}
        answer={progress(at(0), 0, 0.4)}
        correct={2}
        rejects={[progress(at(2), 1.0, 0.3), progress(at(3), 1.2, 0.3), 0]}
      />
    </Stage>
  );
}
