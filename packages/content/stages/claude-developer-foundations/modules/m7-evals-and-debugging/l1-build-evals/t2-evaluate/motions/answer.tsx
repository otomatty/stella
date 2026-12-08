// 文と動きの対応 (答え)
// 0 「答えは A です。」A に緑の ○。
// 1 「件数と割合があり、数えて達成を判定できます。」A に札。B・C を薄くする。
// 2 「A は、丁寧さを測る尺度が、決まっていません。」A に ✕ と札。
// 3 「C は、どこまでで達成なのかが、決まっていません。」C に ✕ と札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, AnswerMark, Choices, colors, progress, Stage, useBeats } from "./lib/kit";
import { choices, QUESTION } from "./lib/choices";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1, 3.2, 3.2, 3.2]);
  return (
    <Stage>
      <Appear x={960} y={170} amount={1}>
        <text textAnchor="middle" fontSize={50} fontWeight={700} fill={colors.ink}>
          {QUESTION}
        </text>
      </Appear>
      <Choices
        items={choices}
        amounts={[1, 1, 1]}
        answer={0}
        rejects={[0, progress(at(2), 0.1, 0.3), progress(at(3), 0.1, 0.3)]}
        dim={[0, progress(at(1), 0, 0.4), progress(at(1), 0, 0.4)]}
        tags={[
          { text: "近く、自動で採点", amount: progress(at(1), 0.2, 0.4), color: colors.ok },
          { text: "偏りがある", amount: progress(at(2), 0.3, 0.4), color: colors.ng },
          { text: "確かめられない", amount: progress(at(3), 0.3, 0.4), color: colors.ng },
        ]}
      />
      <AnswerMark index={0} amount={progress(at(0), 0, 0.4)} />
    </Stage>
  );
}
