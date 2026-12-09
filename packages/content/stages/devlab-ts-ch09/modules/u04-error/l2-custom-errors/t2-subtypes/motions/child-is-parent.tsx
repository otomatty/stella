import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, GREEN, LINE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  'const room = new RoomUnavailable("A1");',
  "console.log(room instanceof RoomUnavailable);",
  "console.log(room instanceof BookingCodeError);",
  "console.log(room instanceof Error);",
];

const nodes = [
  { y: 260, label: "Error", color: "#5C5C66", beat: 3 },
  { y: 440, label: "BookingCodeError", color: BLUE, beat: 2 },
  { y: 620, label: "RoomUnavailable", color: VIOLET, beat: 1 },
];

export default function ChildIsParent({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const enter = (index: number) => fadeAt(time, beats[index].start, 0.5);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={48}
        y={300}
        width={976}
        time={time}
        lines={lines}
        fontSize={28}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [3] },
        ]}
      />
      {nodes.map((node) => (
        <g key={node.label}>
          <rect
            x={1130}
            y={node.y}
            width={420}
            height={110}
            rx={18}
            fill="#fff"
            stroke={node.color}
            strokeWidth={5}
          />
          <Text x={1340} y={node.y + 70} size={38} fill={node.color}>
            {node.label}
          </Text>
          <g opacity={enter(node.beat)}>
            <rect x={1580} y={node.y + 20} width={170} height={70} rx={35} fill={GREEN} />
            <Text x={1665} y={node.y + 70} size={36} fill="#fff">
              true
            </Text>
          </g>
        </g>
      ))}
      <path
        d="M1340 620v-70m-17 22 17-22 17 22M1340 440v-70m-17 22 17-22 17 22"
        fill="none"
        stroke={LINE}
        strokeWidth={6}
      />
      <g opacity={enter(0)}>
        <rect x={1130} y={810} width={420} height={90} rx={45} fill={VIOLET} />
        <Text x={1340} y={868} size={36} fill="#fff">
          room
        </Text>
        <path d="M1340 810v-60m-17 22 17-22 17 22" fill="none" stroke={VIOLET} strokeWidth={6} />
      </g>
    </svg>
  );
}
