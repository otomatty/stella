// 文と動きの対応 (1 つの会話の枠に、修正の履歴が積まれる)
// 0 「注文サポートで、日別の返品件数を集計しています。」枠に青の依頼。
// 1 「休業日を除くよう、2 回直しました。」青の修正 1・修正 2。
// 2 「3 回目の集計にも、休業日の行が残っています。」灰色の集計の札と ✕。
// 3 「そこで、確実に直したいと思います。」右に「確実に直す」の札。
// 4 「どうすればよいでしょうか。」右に疑問の印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Blk, colors, Mark, progress, QMark, Stage, useBeats, Win } from "./lib/kit";

const X = 240;
const W = 600;

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats);
  const ask = progress(at(0), 0, 0.5);
  const fix = (i: number) => progress(at(1), i * 0.4, 0.4);
  const out = progress(at(2), 0, 0.5);
  const goal = progress(at(3), 0, 0.5);
  const q = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <Win x={X} y={150} w={W + 40} h={740} title="会話" amount={ask}>
        <Blk
          x={X + 20}
          y={175}
          w={W}
          h={70}
          lines={["日別の返品件数を集計"]}
          fill={colors.blue}
          ink="white"
          amount={ask}
        />
        <Blk
          x={X + 20}
          y={265}
          w={W}
          h={70}
          lines={["修正 1 休業日を除く"]}
          fill={colors.blue}
          ink="white"
          amount={fix(0)}
        />
        <Blk
          x={X + 20}
          y={355}
          w={W}
          h={70}
          lines={["修正 2 休業日を除く"]}
          fill={colors.blue}
          ink="white"
          amount={fix(1)}
        />
        <Blk
          x={X + 20}
          y={445}
          w={W}
          h={130}
          lines={["3 回目の集計", "休業日の行が残る"]}
          amount={out}
        />
        <Mark kind="ng" x={X + W - 30} y={510} amount={out} />
      </Win>
      <Blk
        x={1120}
        y={420}
        w={560}
        h={110}
        lines={["確実に直す"]}
        fill={colors.soft}
        stroke={colors.violet}
        dashed
        amount={goal}
      />
      <QMark x={1400} y={650} amount={q} />
    </Stage>
  );
}
