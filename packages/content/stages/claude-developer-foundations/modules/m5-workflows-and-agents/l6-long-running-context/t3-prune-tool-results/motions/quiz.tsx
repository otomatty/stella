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
        title="注文の確認"
        lines={["商品を 1 件ずつ調べるたび、", "検索の結果が 50 件返る"]}
        amount={progress(at(0), 0, 0.4)}
      />
      <Note
        x={60}
        y={430}
        w={780}
        lines={["最初に決めた照合条件を、", "見落とすようになった"]}
        amount={progress(at(1), 0, 0.4)}
      />
      <Note
        x={60}
        y={650}
        w={780}
        lines={["直近 3 回の結果は、まだ使う"]}
        amount={progress(at(2), 0, 0.4)}
      />
      <Choices options={OPTIONS} amounts={[0, 1, 2].map((i) => progress(at(3), i * 0.55, 0.4))} />
    </Stage>
  );
}
