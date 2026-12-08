// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは A です。」A に緑の ○。
// 1 「使うかどうかは、説明をもとに決まります。」description の札をピンクの枠で囲む。
// 2 「B は、本文が使うと決まってから読まれるので違います。」B に赤の ✕。
// 3 「C は、Skill の見つけ方とは別なので違います。」C に赤の ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, Focus, progress, Stage, useBeats } from "./lib/kit";
import { choices } from "./lib/quiz-data";
import { Left } from "./lib/quiz-left";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Left />
      <Focus x={600} y={620} w={740} h={100} amount={progress(at(1), 0, 0.3)} />
      <Choices
        items={choices}
        correct={0}
        answer={progress(at(0), 0, 0.4)}
        rejects={[0, progress(at(2), 0.3, 0.4), progress(at(3), 0.3, 0.4)]}
      />
    </Stage>
  );
}
