import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, Note, progress, Stage, useBeats } from "./lib/kit";
import { OPTIONS } from "./lib/options";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Note
        x={60}
        y={180}
        w={780}
        title="注文サポートの会話"
        lines={["長くなり、枠に近づいた"]}
        amount={progress(at(0), 0, 0.4)}
      />
      <Note
        x={60}
        y={380}
        w={780}
        lines={["最初に決めた「返品は 30 日以内」", "という条件は、残したい"]}
        amount={progress(at(1), 0, 0.4)}
      />
      <Choices options={OPTIONS} amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))} />
    </Stage>
  );
}
