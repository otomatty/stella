// 文と動きの対応 (分類の行。1 つの図)
// 0 「問い合わせの分類は、毎日たくさん届く単純な処理です。」処理の札。
// 1 「速度と費用を優先するので、Claude Haiku 5.5 から始めます。」速度 (青)・費用 (橙) の札と矢印、Haiku 5.5 の札。
// 2 「足りない点が見つかったときだけ、上のモデルに替えます。」Haiku 5.5 の下に「足りなければ上のモデルへ」の札。
//
// 主な矩形 [x, y, 幅, 高さ]: 処理の札 [80,225,520,150]、速度・費用 [630,230,200,70]、Haiku 5.5 [1170,235,600,130]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Card, colors, Pill, progress, Stage, useBeats } from "./lib/kit";
import { Model } from "./lib/model";

export default function FitFast({ beats }: MotionProps) {
  const at = useBeats(beats, [3, 3.4, 3]);
  return (
    <Stage>
      <Card
        x={340}
        y={300}
        w={520}
        h={150}
        lines={["問い合わせの分類", "毎日たくさん、単純"]}
        font={34}
        align="start"
        amount={progress(at(0), 0, 0.45)}
      />
      <Pill
        x={730}
        y={265}
        text="速度"
        font={30}
        fill={colors.speed}
        color="white"
        amount={progress(at(1), 0, 0.4)}
      />
      <Pill
        x={730}
        y={335}
        text="費用"
        font={30}
        fill={colors.cost}
        color="white"
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Arrow x1={830} y1={300} x2={1140} y2={300} draw={progress(at(1), 0.6, 0.6)} />
      <Model
        y={300}
        name="Claude Haiku 5.5"
        amount={progress(at(1), 1.2, 0.45)}
        frame={progress(at(1), 1.2, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <Pill
        x={1470}
        y={430}
        text="足りなければ上のモデルへ"
        font={30}
        amount={progress(at(2), 0, 0.45)}
      />
    </Stage>
  );
}
