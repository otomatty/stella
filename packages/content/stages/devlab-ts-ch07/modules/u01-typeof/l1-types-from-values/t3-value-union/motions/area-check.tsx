// 文と動きの対応 (左にコード、右に図)。how の最後の図 (AREAS・キー・AreaName の 3 枚の札と矢印) を同じ形で置く。
// 0 「変数 room には、一覧にある会話室を入れられます。」7 行目を明るくし、AreaName に紫の下線。AreaName の札の「会話室」の枠がピンクになる。
// 1 「一覧にない読書室を入れると、コンパイルエラーになります。」8 行目を明るくし、札の下に「読書室」の破線の枠とピンクの ✕、8 行目にもピンクの ✕。
// 2 「一覧の名前だけが、AreaName の型として使えます。」6 行目を明るくし、AreaName の札をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 会話室の枠 [1330,714,260,122] (次の文で消える)。
// 1: 読書室の枠 [1068,880,248,64]、✕ [1330,880,64,64]。コードの ✕ は x 620 y 500。
// 2: 囲み [1036,652,848,206]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  AreaCode,
  CardFrame,
  Canvas,
  Mono,
  Slot,
  UnionBars,
  UpArrow,
  areaLines,
  blue,
  cardY,
  ink,
  pink,
  useMotionTime,
  violet,
} from "./area-parts";

const keys = ["quiet", "group", "kids"] as const;
const values = ["静読室", "会話室", "こども室"] as const;

export default function AreaCheck({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 1.0, 0.8]);
  const glow = progress(0, 0, 0.3);
  const bad = progress(1, 0, 0.4);
  const ring = progress(2, 0, 0.3);
  return (
    <Canvas>
      <AreaCode
        time={time}
        lines={areaLines}
        lit={[
          { at: beats[0].start, lines: [6] },
          { at: beats[1].start, lines: [7] },
          { at: beats[2].start, lines: [5] },
        ]}
        underlines={[
          { line: 6, text: "AreaName", color: violet, from: beats[0].start, to: beats[1].start },
          { line: 7, text: "AreaName", color: violet, from: beats[1].start, to: beats[2].start },
          { line: 5, text: "AreaName", color: violet, from: beats[2].start },
        ]}
      />
      <g opacity={bad}>
        <Mono x={620} y={500} size={44} fill={pink} anchor="middle">
          ✕
        </Mono>
      </g>
      <CardFrame y={cardY.areas} color={blue} name="AREAS" />
      {keys.map((key, index) => (
        <Slot
          key={key}
          index={index}
          y={cardY.areas}
          name={key}
          value={`"${values[index]}"`}
          valueColor={blue}
        />
      ))}
      <CardFrame y={cardY.keys} color={ink} name="keyof typeof AREAS" />
      {keys.map((key, index) => (
        <Slot key={key} index={index} y={cardY.keys} value={`"${key}"`} />
      ))}
      {keys.map((key, index) => (
        <UpArrow
          key={key}
          index={index}
          fromY={cardY.keys - 6}
          toY={cardY.areas + 190 + 8}
          color={ink}
          opacity={1}
        />
      ))}
      <CardFrame y={cardY.name} color={violet} name="AreaName" glow={ring} />
      {values.map((value, index) => (
        <Slot
          key={value}
          index={index}
          y={cardY.name}
          value={`"${value}"`}
          valueColor={violet}
          glow={index === 1 ? glow * (1 - bad) : 0}
        />
      ))}
      <UnionBars y={cardY.name} color={violet} opacity={1} />
      <g opacity={bad}>
        <rect
          x={1068}
          y={880}
          width={248}
          height={64}
          rx={14}
          fill="#fff"
          stroke={ink}
          strokeWidth={3}
          strokeDasharray="10 8"
        />
        <Mono x={1192} y={912} size={34} anchor="middle">
          "読書室"
        </Mono>
        <Mono x={1362} y={912} size={52} fill={pink} anchor="middle">
          ✕
        </Mono>
      </g>
    </Canvas>
  );
}
