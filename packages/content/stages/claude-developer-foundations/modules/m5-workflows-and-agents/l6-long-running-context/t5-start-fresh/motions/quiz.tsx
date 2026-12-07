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
        title="いまの会話"
        lines={["返品の集計を作った会話が、", "長く続いている"]}
        amount={progress(at(0), 0, 0.4)}
      />
      <Note
        x={60}
        y={430}
        w={780}
        lines={["次は、商品ページの文言を", "直す、別の仕事"]}
        amount={progress(at(1), 0, 0.4)}
      />
      <Note
        x={60}
        y={650}
        w={780}
        lines={["前の集計の内容は、", "もう使わない"]}
        amount={progress(at(2), 0, 0.4)}
      />
      <Choices options={OPTIONS} amounts={[0, 1, 2].map((i) => progress(at(3), i * 0.55, 0.4))} />
    </Stage>
  );
}
