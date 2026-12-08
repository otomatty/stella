// 文と動きの対応 (場面 → やりたいこと → 問い。1 つのイラスト)
// 0 「分類と下書きは、Claude Haiku 5.5 で足りています。」3 枚の処理の札。分類と下書きに青の Haiku 5.5 の札と緑の○。
// 1 「ところが、難しい相談の判断は、安いモデルでは足りません。」3 枚目にも Haiku 5.5 の札と赤の✕、「質が足りない」の札。
// 2 「かといって、全件に Claude Opus 5.5 を使うと、費用がかさみます。」下に紫の Opus 5.5 の札が 3 枚と橙の「費用がかさむ」の札。
// 3 「ふだんは安いモデルで進め、難しい判断だけ強いモデルに頼りたいと思います。」Opus の 3 枚と費用の札が薄くなり、3 枚目の下にだけ点線の Opus 5.5 の札 (ピンクの枠)。
// 4 「どうすればよいでしょうか。」3 枚目の札の上に疑問の印。
//
// 主な矩形 [x, y, 幅, 高さ]: 処理の札 [120,230,480,140] ほか (x=720・1320)、Haiku の札 y=450、Opus の札 y=700。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, Mark, Pill, progress, Question, Stage, useBeats } from "./lib/kit";
import { ModelTag } from "./lib/tags";

const JOBS = [
  { x: 360, lines: ["問い合わせの分類"] },
  { x: 960, lines: ["返信の下書き"] },
  { x: 1560, lines: ["難しい相談の判断"] },
];

export default function HardCases({ beats }: MotionProps) {
  const at = useBeats(beats, [3, 3.8, 3.6, 4, 1.6]);
  const fadeBig = 1 - progress(at(3), 0, 0.4);
  return (
    <Stage>
      {JOBS.map((job, i) => (
        <Card
          key={job.x}
          x={job.x}
          y={300}
          w={480}
          h={140}
          lines={job.lines}
          font={40}
          amount={progress(at(0), i * 0.4, 0.45)}
        />
      ))}
      <ModelTag x={360} y={450} name="Claude Haiku 5.5" amount={progress(at(0), 1.4, 0.4)} />
      <ModelTag x={960} y={450} name="Claude Haiku 5.5" amount={progress(at(0), 1.8, 0.4)} />
      <ModelTag x={1560} y={450} name="Claude Haiku 5.5" amount={progress(at(1), 0, 0.4)} />
      <Mark x={360} y={540} kind="good" amount={progress(at(0), 2, 0.3)} />
      <Mark x={960} y={540} kind="good" amount={progress(at(0), 2.3, 0.3)} />
      <Mark x={1560} y={540} kind="bad" amount={progress(at(1), 0.5, 0.3)} />
      <Pill x={1560} y={625} text="質が足りない" font={32} amount={progress(at(1), 0.9, 0.4)} />
      {[360, 960, 1560].map((x, i) => (
        <ModelTag
          key={x}
          x={x}
          y={760}
          name="Claude Opus 5.5"
          strong
          amount={progress(at(2), i * 0.3, 0.4)}
          opacity={fadeBig}
        />
      ))}
      <Pill
        x={960}
        y={880}
        text="費用がかさむ"
        font={36}
        fill={colors.cost}
        color="white"
        amount={progress(at(2), 1.2, 0.45)}
        opacity={fadeBig}
      />
      <ModelTag
        x={1560}
        y={760}
        name="Claude Opus 5.5"
        strong
        dashed
        frame={1}
        amount={progress(at(3), 0.5, 0.45)}
      />
      <Question x={1560} y={150} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
