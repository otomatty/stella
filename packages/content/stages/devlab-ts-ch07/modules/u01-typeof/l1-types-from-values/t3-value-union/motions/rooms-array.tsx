// 文と動きの対応 (左にコード、右に図)。how と同じ 3 枚の札を、配列の一覧で作る。
// 0 「名前の一覧が配列のときも、考え方は同じです。」1 行目を明るくし、ROOMS に青の下線。青の札 ROOMS (番号 0・1・2 と値) を出す。
// 1 「角かっこに number を書くと、全要素の型を集められます。」2 行目の number に黒の下線。黒の札 [number] を出し、黒の矢印が 3 本 ROOMS の札へ伸びる。
// 2 「RoomName は、三つの名前のユニオン型になります。」2 行目を明るくし、RoomName に紫の下線。紫の札 RoomName に 3 つの値が順に並ぶ。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: ROOMS の札 [1044,140,832,190]。
// 1: [number] の札 [1044,400,832,190]、矢印 [1178,336,24,60]・[1446,336,24,60]・[1714,336,24,60]。
// 2: RoomName の札 [1044,660,832,190]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  AreaCode,
  CardFrame,
  Canvas,
  Mono,
  Slot,
  UnionBars,
  UpArrow,
  blue,
  cardY,
  ink,
  roomLines,
  slotX,
  useMotionTime,
  violet,
} from "./area-parts";

const values = ["静読室", "会話室", "こども室"] as const;

export default function RoomsArray({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 1.0, 1.2]);
  const rooms = progress(0);
  const numberCard = progress(1);
  const arrows = progress(1, 0.3, 0.7);
  const chip = (index: number) => progress(2, 0.3 * index, 0.3 * index + 0.35);
  const name = progress(2, 0, 0.3);
  return (
    <Canvas>
      <AreaCode
        time={time}
        lines={roomLines}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
        ]}
        underlines={[
          { line: 0, text: "ROOMS", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 1, text: "number", color: "#FFFFFF", from: beats[1].start, to: beats[2].start },
          { line: 1, text: "RoomName", color: violet, from: beats[2].start },
        ]}
      />
      <CardFrame y={cardY.areas} color={blue} name="ROOMS" opacity={rooms} />
      {values.map((value, index) => (
        <Slot
          key={value}
          index={index}
          y={cardY.areas}
          name={String(index)}
          value={`"${value}"`}
          valueColor={blue}
          opacity={rooms}
        />
      ))}
      <CardFrame y={cardY.keys} color={ink} name="[number]" opacity={numberCard} />
      {values.map((value, index) => (
        <g key={value} opacity={numberCard}>
          <rect
            x={slotX(index)}
            y={cardY.keys + 60}
            width={248}
            height={110}
            rx={16}
            fill="#F4F4F7"
            stroke="#DDDDE2"
            strokeWidth={2}
          />
          <Mono x={slotX(index) + 124} y={cardY.keys + 115} size={34} anchor="middle">
            number
          </Mono>
        </g>
      ))}
      {values.map((value, index) => (
        <UpArrow
          key={value}
          index={index}
          fromY={cardY.keys - 6}
          toY={cardY.areas + 190 + 8}
          color={ink}
          opacity={arrows}
        />
      ))}
      <CardFrame y={cardY.name} color={violet} name="RoomName" opacity={name} />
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
