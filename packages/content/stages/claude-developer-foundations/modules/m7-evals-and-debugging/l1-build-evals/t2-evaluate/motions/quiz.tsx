import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Choices, colors, progress, Stage, useBeats } from "./lib/kit";
import { choices, QUESTION } from "./lib/choices";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3, 2.4]);
  return (
    <Stage>
      <Appear x={960} y={170} amount={progress(at(0), 0, 0.45)}>
        <text textAnchor="middle" fontSize={50} fontWeight={700} fill={colors.ink}>
          {QUESTION}
        </text>
      </Appear>
      <Choices items={choices} amounts={[0, 1, 2].map((i) => progress(at(1), i * 0.5, 0.45))} />
    </Stage>
  );
}
