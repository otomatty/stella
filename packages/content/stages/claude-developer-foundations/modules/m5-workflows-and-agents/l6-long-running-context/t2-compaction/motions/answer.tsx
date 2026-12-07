import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, Note, progress, Stage, useBeats } from "./lib/kit";
import { OPTIONS } from "./lib/options";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Note x={60} y={180} w={780} title="注文サポートの会話" lines={["長くなり、枠に近づいた"]} />
      <Note
        x={60}
        y={380}
        w={780}
        lines={["最初に決めた「返品は 30 日以内」", "という条件は、残したい"]}
        focus={progress(at(1), 0, 0.3)}
      />
      <Choices
        options={OPTIONS}
        answer={progress(at(0), 0, 0.4)}
        rejects={[progress(at(2), 0, 0.4), 0, progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
