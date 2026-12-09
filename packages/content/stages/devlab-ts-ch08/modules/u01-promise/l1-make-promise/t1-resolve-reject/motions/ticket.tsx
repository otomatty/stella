import { useCurrentFrame, useVideoConfig } from "remotion";
import { fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, Text } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

export function useTicketTime(beats: MotionProps["beats"]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return { time, enter: (beat: number) => fadeAt(time, beats[beat].start, 0.6) };
}

export function Ticket({
  x,
  y,
  label,
  value,
  color = BLUE,
  opacity = 1,
}: {
  x: number;
  y: number;
  label: string;
  value?: string;
  color?: string;
  opacity?: number;
}) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <path
        d="M20 0H500Q520 0 520 20V74a16 16 0 0 0 0 32v54q0 20-20 20H20Q0 180 0 160v-54a16 16 0 0 0 0-32V20Q0 0 20 0Z"
        fill="#fff"
        stroke={color}
        strokeWidth={4}
      />
      <path d="M32 90H488" stroke={color} strokeWidth={2} strokeDasharray="7 8" opacity={0.45} />
      <Text x={260} y={62} size={40} fill={color}>
        {label}
      </Text>
      {value && (
        <Text x={260} y={148} size={36}>
          {value}
        </Text>
      )}
    </g>
  );
}
