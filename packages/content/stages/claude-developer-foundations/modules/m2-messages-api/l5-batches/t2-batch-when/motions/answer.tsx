// 文と動きの対応 (問題の場面を引き継ぐ)
// 0 「答えは A です。」A に緑の○。
// 1 「問い合わせの番号から作れば、結果を元の問い合わせに結び付けられます。」コードをピンクの枠で囲む。
// 2 「B は、結果が送った順に並ぶとは限らないので、違います。」B に赤の✕。
// 3 「C は、custom_id が無いと、結果を結ぶ手がかりが無くなるので、違います。」C に赤の✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices } from "./lib/quiz-kit";
import { choices, Problem } from "./lib/quiz-parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [1.0, 3.6, 3.6, 4.4]);
  return (
    <Stage>
      <Problem time={time} frame={progress(at(1), 0.3, 0.4)} />
      <Choices
        choices={choices}
        correct={0}
        amounts={[1, 1, 1]}
        answer={progress(at(0))}
        rejects={[0, progress(at(2), 1.0, 0.3), progress(at(3), 1.4, 0.3)]}
      />
    </Stage>
  );
}
