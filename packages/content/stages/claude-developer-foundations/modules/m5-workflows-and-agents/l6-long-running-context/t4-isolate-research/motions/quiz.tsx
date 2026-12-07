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
        title="返品の理由"
        lines={["3 つの倉庫の記録から", "理由を調べる"]}
        amount={progress(at(0), 0, 0.4)}
      />
      <Note
        x={60}
        y={430}
        w={780}
        lines={["記録が長く、親の会話が", "埋まりかけている"]}
        amount={progress(at(1), 0, 0.4)}
      />
      <Note
        x={60}
        y={650}
        w={780}
        lines={["必要なのは、倉庫ごとの", "理由と件数だけ"]}
        amount={progress(at(2), 0, 0.4)}
      />
      <Choices options={OPTIONS} amounts={[0, 1, 2].map((i) => progress(at(3), i * 0.55, 0.4))} />
    </Stage>
  );
}
