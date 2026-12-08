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
        title="返品の理由"
        lines={["3 つの倉庫の記録から", "理由を調べる"]}
      />
      <Note
        x={60}
        y={430}
        w={780}
        lines={["記録が長く、親の会話が", "埋まりかけている"]}
        focus={progress(at(1), 0, 0.3)}
      />
      <Note
        x={60}
        y={650}
        w={780}
        lines={["必要なのは、倉庫ごとの", "理由と件数だけ"]}
        focus={progress(at(1), 0.2, 0.3)}
      />
      <Choices
        options={OPTIONS}
        answer={progress(at(0), 0, 0.4)}
        rejects={[progress(at(2), 0, 0.4), 0, progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
