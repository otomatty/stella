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
        title="毎朝の照合"
        lines={["毎朝、新しい会話で", "照合を続ける"]}
        amount={progress(at(0), 0, 0.4)}
      />
      <Note
        x={60}
        y={430}
        w={780}
        lines={["前日にどこまで済んだかを、", "引き継ぎたい"]}
        amount={progress(at(1), 0, 0.4)}
      />
      <Choices options={OPTIONS} amounts={[0, 1, 2].map((i) => progress(at(2), i * 0.55, 0.4))} />
    </Stage>
  );
}
