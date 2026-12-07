// 文と動きの対応 (中央に 1 つのリクエスト。青の規則に、ピンクの破線 = cache_control の枠)
// 0 「注文サポートの system には、規則があり、キャッシュも効いています。」青の「規則」とピンクの破線の枠、紫の「質問」が出る。
// 1 「この system に、いまの時刻も入れたいと思います。」右に紫の「いまの時刻」の札が出る。
// 2 「どこに入れればよいでしょうか。」時刻の札を囲み、横に疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Focus, Question, Tile } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 3.0, 1.8]);
  const ask = progress(at(2), 0, 0.4);
  return (
    <Stage>
      <Tile
        x={640}
        y={480}
        w={420}
        h={130}
        fill={colors.fixed}
        lines={["規則"]}
        font={36}
        amount={progress(at(0), 0.2, 0.5)}
      />
      <Focus
        x={430}
        y={415}
        width={420}
        height={130}
        amount={progress(at(0), 0.9, 0.5)}
        dashed
        radius={20}
      />
      <Tile
        x={1010}
        y={480}
        w={200}
        h={130}
        fill={colors.varying}
        lines={["質問"]}
        font={32}
        amount={progress(at(0), 1.4, 0.5)}
      />
      <Tile
        x={1440}
        y={480}
        w={260}
        h={130}
        fill={colors.varying}
        lines={["いまの時刻"]}
        font={32}
        amount={progress(at(1), 0.2, 0.5)}
        focus={ask}
      />
      <Question x={1640} y={400} amount={ask} />
    </Stage>
  );
}
