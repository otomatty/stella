// 部屋の台帳のたとえ。番号の札から定員の札を引けることを、5 文で見せる。
import { BLUE, PINK, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useTime } from "./common";

const rows = [
  { room: "A1", seats: "6 人", y: 330 },
  { room: "B2", seats: "10 人", y: 530 },
];

export default function LedgerStory({ beats }: MotionProps) {
  const { enter } = useTime(beats);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" aria-hidden="true">
      <rect
        x={380}
        y={170}
        width={1160}
        height={660}
        rx={28}
        fill="#fffdf6"
        stroke="#d9c9a3"
        strokeWidth={5}
      />
      <Text x={960} y={250} size={48} fill="#7a6a3a" opacity={enter(0)}>
        会議室の台帳
      </Text>
      <Text x={600} y={310} size={34} fill={BLUE} weight={500} opacity={enter(0)}>
        部屋番号
      </Text>
      <Text x={1320} y={310} size={34} fill={VIOLET} weight={500} opacity={enter(1)}>
        定員
      </Text>
      {rows.map((row) => {
        const arrow = enter(4);
        return (
          <g key={row.room}>
            <g opacity={enter(0)}>
              <rect
                x={480}
                y={row.y}
                width={240}
                height={110}
                rx={16}
                fill="#f5f8ff"
                stroke={BLUE}
                strokeWidth={4}
              />
              <Text x={600} y={row.y + 74} size={52} fill={BLUE}>
                {row.room}
              </Text>
            </g>
            <g opacity={enter(1)}>
              <rect
                x={1180}
                y={row.y}
                width={280}
                height={110}
                rx={16}
                fill="#faf6ff"
                stroke={VIOLET}
                strokeWidth={4}
              />
              <Text x={1320} y={row.y + 74} size={52} fill={VIOLET}>
                {row.seats}
              </Text>
            </g>
            <g opacity={arrow}>
              <path
                d={`M 724 ${row.y + 55} L ${724 + (440 - 40) * arrow} ${row.y + 55}`}
                stroke={PINK}
                strokeWidth={6}
                fill="none"
              />
              <path d={`M 1164 ${row.y + 55} l -30 -16 l 0 32 z`} fill={PINK} />
            </g>
            <g opacity={enter(2) * (1 - enter(4))}>
              <rect
                x={466}
                y={row.y - 14}
                width={1008}
                height={138}
                rx={22}
                fill="none"
                stroke={PINK}
                strokeWidth={4}
                strokeDasharray="14 10"
              />
            </g>
          </g>
        );
      })}
      <g opacity={enter(3) * (1 - enter(4))}>
        <Text x={960} y={500} size={120} fill={PINK}>
          ？
        </Text>
      </g>
      <Text x={960} y={900} size={40} fill="#7a6a3a" opacity={enter(2) * (1 - enter(4))}>
        何部屋分あるか知りたい
      </Text>
      <Text x={960} y={900} size={40} fill="#7a6a3a" opacity={enter(4)}>
        番号の札を見て、定員の札を引く
      </Text>
    </svg>
  );
}
