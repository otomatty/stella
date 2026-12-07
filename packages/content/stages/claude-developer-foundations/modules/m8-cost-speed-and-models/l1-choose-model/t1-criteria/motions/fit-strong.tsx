// 文と動きの対応 (相談の判断の行。上の分類の行は前の場面のまま残す)
// 0 「難しい相談の判断は、正確さが費用より大事な処理です。」下の行に処理の札。
// 1 「性能を優先するので、Claude Opus 5.5 から始めます。」性能 (紫) の札と矢印、Opus 5.5 の札。
// 2 「そのあとで、効率を上げる方法を探します。」Opus 5.5 の下に「あとから効率を上げる」の札。
//
// 主な矩形 [x, y, 幅, 高さ]: 上の行は fit-fast と同じ。下の行 y=680 (札 [80,605,520,150]・Opus 5.5 [1170,615,600,130])。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Card, colors, Pill, progress, Stage, useBeats } from "./lib/kit";
import { Model } from "./lib/model";

export default function FitStrong({ beats }: MotionProps) {
  const at = useBeats(beats, [3, 3, 2.4]);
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
      />
      <Pill x={730} y={265} text="速度" font={30} fill={colors.speed} color="white" />
      <Pill x={730} y={335} text="費用" font={30} fill={colors.cost} color="white" />
      <Arrow x1={830} y1={300} x2={1140} y2={300} />
      <Model y={300} name="Claude Haiku 5.5" amount={1} frame={0} />
      <Pill x={1470} y={430} text="足りなければ上のモデルへ" font={30} />

      <Card
        x={340}
        y={680}
        w={520}
        h={150}
        lines={["難しい相談の判断", "正確さが費用より大事"]}
        font={34}
        align="start"
        amount={progress(at(0), 0, 0.45)}
      />
      <Pill
        x={730}
        y={680}
        text="性能"
        font={30}
        fill={colors.power}
        color="white"
        amount={progress(at(1), 0, 0.4)}
      />
      <Arrow x1={830} y1={680} x2={1140} y2={680} draw={progress(at(1), 0.4, 0.6)} />
      <Model
        y={680}
        name="Claude Opus 5.5"
        amount={progress(at(1), 1, 0.45)}
        frame={progress(at(1), 1, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <Pill
        x={1470}
        y={810}
        text="あとから効率を上げる"
        font={30}
        amount={progress(at(2), 0, 0.45)}
      />
    </Stage>
  );
}
