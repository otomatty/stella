import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, Note, progress, Stage, useBeats } from "./lib/kit";
import { OPTIONS } from "./lib/options";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Note
        x={60}
        y={180}
        w={780}
        title="毎朝の照合"
        lines={["毎朝、新しい会話で", "照合を続ける"]}
      />
      <Note
        x={60}
        y={430}
        w={780}
        lines={["前日にどこまで済んだかを、", "引き継ぎたい"]}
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
