import { useCurrentFrame, useVideoConfig } from "remotion";
import { fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, INK, LINE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

export function useTime(beats: MotionProps["beats"]) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  return { time, enter: (i: number) => fadeAt(time, beats[i].start, 0.55) };
}

/** 番号と定員の 1 組。キーは青、値は紫。 */
export function Pair({
  x,
  y,
  room,
  seats,
  w = 330,
  colored = 1,
}: {
  x: number;
  y: number;
  room: string;
  seats: string;
  w?: number;
  colored?: number;
}) {
  const left = x + w * 0.3;
  const right = x + w * 0.72;
  return (
    <g>
      <rect x={x} y={y} width={w} height={90} rx={14} fill="#fff" stroke={LINE} strokeWidth={3} />
      <Text x={left} y={y + 59} size={40} fill={INK}>
        {room}
      </Text>
      <Text x={right} y={y + 59} size={40} fill={INK}>
        {seats}
      </Text>
      <Text x={left} y={y + 59} size={40} fill={BLUE} opacity={colored}>
        {room}
      </Text>
      <Text x={right} y={y + 59} size={40} fill={VIOLET} opacity={colored}>
        {seats}
      </Text>
    </g>
  );
}
