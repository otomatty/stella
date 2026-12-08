// 文と動きの対応 (左にコード、右に図)。動画の文は 5 つ。
// 0 「コードでは、閲覧室の一覧は AREAS です。」1〜5 行目を明るくし、AREAS に青の下線。青の札 AREAS (quiet・group・kids と値) を出す。
// 1 「as const を付けるので、値は文字列そのものの型です。」5 行目を明るくし、as const に青の下線。AREAS の札をピンクの枠で囲む。
// 2 「keyof typeof AREAS で、三つのキーの名前を集めます。」6 行目を明るくし、keyof typeof AREAS に黒の下線。黒の札 (キーの名前 3 つ) を出す。
// 3 「それぞれのキーで AREAS を読み、値の型を取り出します。」6 行目を明るくし、(typeof AREAS) に青の下線。黒の矢印が 3 本、キーの札から AREAS の札へ伸びる。
// 4 「取り出した三つの型が、一つのユニオン型 AreaName になります。」6 行目を明るくし、AreaName に紫の下線。紫の札 AreaName に 3 つの値が順に並ぶ。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,…])
// 0: AREAS の札 [1044,140,832,190]。
// 1: 0 にピンクの囲み [1036,132,848,206] (次の文で消える)。
// 2: キーの札 [1044,400,832,190]。
// 3: 矢印 [1178,336,24,60]・[1446,336,24,60]・[1714,336,24,60]。
// 4: AreaName の札 [1044,660,832,190]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  AreaCode,
  CardFrame,
  Canvas,
  Slot,
  UnionBars,
  UpArrow,
  areaLines,
  blue,
  cardY,
  ink,
  useMotionTime,
  violet,
} from "./area-parts";

const keys = ["quiet", "group", "kids"] as const;
const values = ["静読室", "会話室", "こども室"] as const;

export default function AreaHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 0.8, 0.8, 1.0, 1.2]);
  const areas = progress(0);
  const ring = progress(1, 0, 0.3) * (1 - progress(2, 0, 0.3));
  const keyCard = progress(2);
  const arrows = progress(3, 0, 0.5);
  const chip = (index: number) => progress(4, 0.3 * index, 0.3 * index + 0.35);
  const name = progress(4, 0, 0.3);
  return (
    <Canvas>
      <AreaCode
        time={time}
        lines={areaLines.slice(0, 6)}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2, 3, 4] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [5] },
        ]}
        underlines={[
          { line: 0, text: "AREAS", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 4, text: "as const", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 5, text: "keyof typeof AREAS", color: "#FFFFFF", from: beats[2].start },
          {
            line: 5,
            text: "(typeof AREAS)",
            color: blue,
            from: beats[3].start,
            to: beats[4].start,
          },
          { line: 5, text: "AreaName", color: violet, from: beats[4].start },
        ]}
      />
      <CardFrame y={cardY.areas} color={blue} name="AREAS" opacity={areas} glow={ring} />
      {keys.map((key, index) => (
        <Slot
          key={key}
          index={index}
          y={cardY.areas}
          name={key}
          value={`"${values[index]}"`}
          valueColor={blue}
          opacity={areas}
        />
      ))}
      <CardFrame y={cardY.keys} color={ink} name="keyof typeof AREAS" opacity={keyCard} />
      {keys.map((key, index) => (
        <Slot key={key} index={index} y={cardY.keys} value={`"${key}"`} opacity={keyCard} />
      ))}
      {keys.map((key, index) => (
        <UpArrow
          key={key}
          index={index}
          fromY={cardY.keys - 6}
          toY={cardY.areas + 190 + 8}
          color={ink}
          opacity={arrows}
        />
      ))}
      <CardFrame y={cardY.name} color={violet} name="AreaName" opacity={name} />
      {values.map((value, index) => (
        <Slot
          key={value}
          index={index}
          y={cardY.name}
          value={`"${value}"`}
          valueColor={violet}
          opacity={chip(index)}
        />
      ))}
      <UnionBars y={cardY.name} color={violet} opacity={chip(2)} />
    </Canvas>
  );
}
