// 文と動きの対応 (たまった問い合わせをたどる)
// 0 「夜のあいだに、たくさんの問い合わせがたまりました。」上に問い合わせの札が 6 枚並ぶ。
// 1 「強いモデルが、全体を見て、作業の分け方を決めます。」紫の Opus 5.5 の札と矢印。札が 2 枚ずつ 3 つの点線の枠に分かれる。
// 2 「分けた作業を、安いモデルに配ります。」Opus 5.5 から 3 つの青の Haiku 5.5 の札へ矢印と「作業を配る」の札。
// 3 「安いモデルが、それぞれの作業を進めます。」Haiku 5.5 の札の下で線が伸びる。
// 4 「強いモデルが、結果をまとめます。」3 つの札から「まとめ」の札へ矢印。Opus 5.5 の札をピンクの枠で囲む。
//
// 主な矩形 [x, y, 幅, 高さ]: 問い合わせ [230,135,200,90] ほか 5 枚、Opus [770,340,380,80]、Haiku [290,580,380,80] ほか、まとめ [810,815,300,90]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, Card, colors, Pill, progress, Stage, useBeats } from "./lib/kit";
import { ModelTag } from "./lib/tags";

const CX = [330, 582, 834, 1086, 1338, 1590];
const WX = [480, 960, 1440];

export default function OrchTrace({ beats }: MotionProps) {
  const at = useBeats(beats, [3, 3.4, 2.6, 3, 2.6]);
  return (
    <Stage>
      {CX.map((x, i) => (
        <Card
          key={x}
          x={x}
          y={180}
          w={200}
          h={90}
          lines={["問い合わせ"]}
          font={28}
          amount={progress(at(0), i * 0.35, 0.4)}
        />
      ))}
      {[0, 1, 2].map((g) => (
        <Appear
          key={g}
          x={(CX[g * 2] + CX[g * 2 + 1]) / 2}
          y={180}
          amount={progress(at(1), 1.2 + g * 0.2, 0.4)}
        >
          <rect
            x={-150}
            y={-62}
            width={300}
            height={124}
            rx={20}
            fill="none"
            stroke={colors.ink}
            strokeWidth={4}
            strokeDasharray="12 9"
          />
        </Appear>
      ))}
      <Arrow x1={960} y1={250} x2={960} y2={335} draw={progress(at(1), 0, 0.5)} />
      <ModelTag
        x={960}
        y={380}
        name="Claude Opus 5.5"
        strong
        amount={progress(at(1), 0.4, 0.45)}
        frame={progress(at(4), 0.2, 0.3)}
      />
      {WX.map((x, i) => (
        <g key={x}>
          <Arrow
            x1={960 + (x - 960) * 0.25}
            y1={425}
            x2={x}
            y2={575}
            draw={progress(at(2), 0.3 + i * 0.2, 0.5)}
          />
          <ModelTag
            x={x}
            y={620}
            name="Claude Haiku 5.5"
            amount={progress(at(2), 0.8 + i * 0.2, 0.45)}
          />
          <rect
            x={x - 150}
            y={698}
            width={300}
            height={24}
            rx={12}
            fill={colors.pale}
            opacity={progress(at(3), 0, 0.3)}
          />
          <rect
            x={x - 150}
            y={698}
            width={300 * progress(at(3), 0.3 + i * 0.2, 1.6)}
            height={24}
            rx={12}
            fill={colors.speed}
          />
          <Arrow
            x1={x}
            y1={740}
            x2={960 + (x - 960) * 0.3}
            y2={810}
            draw={progress(at(4), 0, 0.5)}
          />
        </g>
      ))}
      <Pill x={560} y={500} text="作業を配る" font={32} amount={progress(at(2), 0.6, 0.4)} />
      <Card
        x={960}
        y={860}
        w={300}
        h={90}
        lines={["まとめ"]}
        font={36}
        amount={progress(at(4), 0.4, 0.45)}
      />
    </Stage>
  );
}
