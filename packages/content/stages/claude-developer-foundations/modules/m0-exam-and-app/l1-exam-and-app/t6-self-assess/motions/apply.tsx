// 文と動きの対応 (注文サポートで印を付ける)
// 0 「注文サポートで、3 つのスキルに印を付けてみます。」3 つのスキルの札が並ぶ。
// 1 「Messages API の仕組みは、場面と理由を言えるので、説明できるです。」1 行目に緑の「説明できる」。
// 2 「統合のレジリエンスは、候補は浮かぶのに、理由を言えません。」2 行目にピンクの「あいまい」。
// 3 「評価の設計は、最初に何を確かめるかが浮かびません。」3 行目に灰色の「知らない」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { LEVELS } from "./lib/levels";
import { Chip, colors, Txt } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const ROWS = [
  { name: "Messages API の仕組み", level: LEVELS.ok },
  { name: "統合のレジリエンス", level: LEVELS.vague },
  { name: "評価の設計", level: LEVELS.none },
];

export default function Apply({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 5.0, 4.8, 4.2]);
  return (
    <Stage>
      {ROWS.map((row, i) => (
        <g key={row.name}>
          <Appear x={0} y={0} amount={progress(at(0), 0.3 + i * 0.4, 0.5)}>
            <rect x={160} y={260 + i * 210} width={1600} height={160} rx={24} fill={colors.soft} />
            <Txt x={220} y={355 + i * 210} size={52} anchor="start">
              {row.name}
            </Txt>
          </Appear>
          <Chip
            x={1450}
            y={340 + i * 210}
            text={row.level.label}
            font={48}
            color={row.level.color}
            solid
            amount={progress(at(i + 1), 0.2, 0.4)}
          />
        </g>
      ))}
    </Stage>
  );
}
