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
        title="いまの会話"
        lines={["返品の集計を作った会話が、", "長く続いている"]}
      />
      <Note
        x={60}
        y={430}
        w={780}
        lines={["次は、商品ページの文言を", "直す、別の仕事"]}
        focus={progress(at(1), 0, 0.3)}
      />
      <Note
        x={60}
        y={650}
        w={780}
        lines={["前の集計の内容は、", "もう使わない"]}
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
