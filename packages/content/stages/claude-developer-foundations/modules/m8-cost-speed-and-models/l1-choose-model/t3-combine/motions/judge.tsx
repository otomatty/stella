// 文と動きの対応 (組み合わせを考える順番。用語の文は部品の beats に入らない)
// 0 「アドバイザーとオーケストレーターの形を、見てきました。」2 枚の札 (アドバイザー・オーケストレーター) が出る。
// 1 「どちらも、モデルの組み合わせと呼びます。」(term。部品の beats には入らない)
// 以下の番号は、動画の文の番号 (部品の beats は 1 の分だけ 1 つ少ない)。
// 2 「ただし、最初から組み合わせる必要はありません。」2 枚の札が消え、3 つの手順の札が矢印でつながって出る。
// 3 「まず、今のモデルで effort を調整して比べます。」1 つめの札「effort を調整する」をピンクの枠で囲む。
// 4 「それでも足りないときに、組み合わせを考えます。」2 つめの札「足りなければ」と 3 つめの札「組み合わせ」を順にピンクの枠で囲む。
// 5 「組み合わせは、effort を下げた単独のモデルと同じ評価で比べます。」下に比べる 3 枚の札と「同じ評価のセット」の札。
//
// 主な矩形 [x, y, 幅, 高さ]: 最初の札 [200,380,640,160]・[1080,380,640,160]、手順 [140,230,480,140] ほか (x=720・1300)、比べる札 y=700。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Card, colors, Pill, progress, Stage, useBeats } from "./lib/kit";

const STEPS = [
  { x: 380, lines: ["1 effort を", "調整する"], color: colors.speed },
  { x: 960, lines: ["2 足りなければ"], color: colors.cost },
  { x: 1540, lines: ["3 組み合わせを", "考える"], color: colors.power },
];
const RIVALS = [
  { x: 380, lines: ["同じモデルを", "低い effort で"] },
  { x: 960, lines: ["一段下のモデルを", "単独で"] },
  { x: 1540, lines: ["モデルの", "組み合わせ"] },
];

export default function Judge({ beats }: MotionProps) {
  const at = useBeats(beats, [3, 3, 3.4, 4.4, 5]);
  const fade = 1 - progress(at(1), 0, 0.4);
  return (
    <Stage>
      <Card
        x={520}
        y={460}
        w={640}
        h={160}
        lines={["アドバイザー"]}
        font={52}
        opacity={fade}
        amount={progress(at(0), 0, 0.45)}
      />
      <Card
        x={1400}
        y={460}
        w={640}
        h={160}
        lines={["オーケストレーター"]}
        font={52}
        opacity={fade}
        amount={progress(at(0), 0.5, 0.45)}
      />
      {STEPS.map((step, i) => (
        <g key={step.x}>
          <Card
            x={step.x}
            y={290}
            w={480}
            h={150}
            lines={step.lines}
            font={38}
            color={step.color}
            amount={progress(at(1), i * 0.4, 0.45)}
            frame={
              i === 0
                ? progress(at(2), 0.2, 0.3) * (1 - progress(at(3), 0, 0.3))
                : progress(at(3), 0.2 + (i - 1) * 0.8, 0.3) * (1 - progress(at(4), 0, 0.3))
            }
          />
          {i < 2 ? (
            <Arrow
              x1={step.x + 250}
              y1={290}
              x2={step.x + 330}
              y2={290}
              draw={progress(at(1), 0.5 + i * 0.4, 0.4)}
            />
          ) : null}
        </g>
      ))}
      <Pill
        x={960}
        y={520}
        text="同じ評価のセットで比べる"
        font={38}
        amount={progress(at(4), 0, 0.45)}
      />
      {RIVALS.map((rival, i) => (
        <Card
          key={rival.x}
          x={rival.x}
          y={710}
          w={480}
          h={150}
          lines={rival.lines}
          font={38}
          amount={progress(at(4), 0.6 + i * 0.5, 0.45)}
          frame={i === 2 ? progress(at(4), 2.2, 0.3) : 0}
        />
      ))}
    </Stage>
  );
}
