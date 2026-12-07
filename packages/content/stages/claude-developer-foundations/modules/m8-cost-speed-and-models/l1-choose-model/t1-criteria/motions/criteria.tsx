// 文と動きの対応 (3 枚の札。用語の文は部品の beats に入らない)
// 0 「モデルを選ぶ前に、確かめる基準が 3 つあります。」性能・費用・速度の 3 枚が見出しだけで出る。
// 1 「1 つめは性能で、必要な機能がそろっているかです。」性能の札をピンクの枠で囲み、説明が出る。
// 2 「2 つめは費用で、開発と本番で使える予算です。」費用の札に枠と説明が出る (性能の枠は消える)。
// 3 「3 つめは速度で、応答までにかけてよい時間です。」(term。部品の beats には入らない)
//    2 の文のあと、用語が消える頃に速度の札に枠と説明が出る。
// 以下の番号は、動画の文の番号 (部品の beats は 3 の分だけ 1 つ少ない)。
//
// 主な矩形 [x, y, 幅, 高さ]: 札 [140,250,480,520]・[720,250,480,520]・[1300,250,480,520]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, colors, progress, Stage, useBeats, useSeconds } from "./lib/kit";

const CARDS = [
  { x: 380, name: "性能", color: colors.power, text: ["必要な機能が", "そろっているか"] },
  { x: 960, name: "費用", color: colors.cost, text: ["開発と本番で", "使える予算"] },
  { x: 1540, name: "速度", color: colors.speed, text: ["応答までに", "かけてよい時間"] },
];

export default function Criteria({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.8, 3, 3]);
  const speedAt = beats[2].end + 1.8;
  const focus = [
    progress(at(1), 0.2, 0.3) * (1 - progress(at(2), 0, 0.3)),
    progress(at(2), 0.2, 0.3) * (1 - progress(time, speedAt, 0.3)),
    progress(time, speedAt, 0.3),
  ];
  const show = [progress(at(1), 0.2, 0.4), progress(at(2), 0.2, 0.4), progress(time, speedAt, 0.4)];
  return (
    <Stage>
      {CARDS.map((card, i) => (
        <Appear key={card.name} x={card.x} y={510} amount={progress(at(0), i * 0.5, 0.45)}>
          <rect x={-240} y={-260} width={480} height={520} rx={26} fill={colors.pale} />
          <path
            d="M -240 -170 V -234 Q -240 -260 -214 -260 H 214 Q 240 -260 240 -234 V -170 Z"
            fill={card.color}
          />
          <text y={-188} textAnchor="middle" fontSize={56} fontWeight={700} fill="white">
            {card.name}
          </text>
          {card.text.map((line, row) => (
            <text
              key={line}
              y={-10 + row * 62}
              textAnchor="middle"
              fontSize={42}
              fontWeight={600}
              fill={colors.ink}
              opacity={show[i]}
            >
              {line}
            </text>
          ))}
          <rect
            x={-248}
            y={-268}
            width={496}
            height={536}
            rx={32}
            fill="none"
            stroke={colors.accent}
            strokeWidth={5}
            opacity={focus[i]}
          />
        </Appear>
      ))}
    </Stage>
  );
}
