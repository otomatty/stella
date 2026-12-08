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
        title="注文の確認"
        lines={["商品を 1 件ずつ調べるたび、", "検索の結果が 50 件返る"]}
      />
      <Note
        x={60}
        y={430}
        w={780}
        lines={["最初に決めた照合条件を、", "見落とすようになった"]}
        focus={progress(at(1), 0, 0.3)}
      />
      <Note
        x={60}
        y={650}
        w={780}
        lines={["直近 3 回の結果は、まだ使う"]}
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
