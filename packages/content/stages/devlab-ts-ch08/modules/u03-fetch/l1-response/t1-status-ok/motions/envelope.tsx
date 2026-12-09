import { useCurrentFrame, useVideoConfig } from "remotion";
import { fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, Text } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

export function useResponseTime(beats: MotionProps["beats"]) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  return { time, enter: (i: number) => fadeAt(time, beats[i].start, 0.55) };
}

export function Envelope({
  x,
  y,
  label,
  opacity = 1,
}: {
  x: number;
  y: number;
  label: string;
  opacity?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <rect width={520} height={230} rx={20} fill="#f5f8ff" stroke={BLUE} strokeWidth={4} />
      <path
        d="M12 14 260 124 508 14M14 214 156 110M506 214 364 110"
        fill="none"
        stroke={BLUE}
        strokeWidth={4}
        strokeOpacity={0.38}
      />
      <rect x={116} y={140} width={288} height={68} rx={12} fill="#fff" />
      <Text x={260} y={188} size={40} fill={BLUE}>
        {label}
      </Text>
    </g>
  );
}
