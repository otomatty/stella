import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, PINK, RED, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  'const requests = ["画面", "机", "画面"];',
  "const fixtureCodes = new Set<string>(requests);",
  "console.log(requests.length, fixtureCodes.size);",
  "",
];

function Card({
  x,
  y,
  label,
  color,
  opacity = 1,
  outline,
}: {
  x: number;
  y: number;
  label: string;
  color: string;
  opacity?: number;
  outline?: string;
}) {
  return (
    <g opacity={opacity}>
      <rect
        x={x}
        y={y}
        width={220}
        height={84}
        rx={14}
        fill="#fff"
        stroke={outline ?? color}
        strokeWidth={outline ? 8 : 4}
      />
      <Text x={x + 110} y={y + 56} size={38} fill={color}>
        {label}
      </Text>
    </g>
  );
}

export default function RequestCards({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const enter = (index: number) => fadeAt(time, beats[index].start, 0.5);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={48}
        y={250}
        width={976}
        time={time}
        lines={lines}
        fontSize={26}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [1] },
          { at: beats[4].start, lines: [1] },
          { at: beats[5].start, lines: [2] },
          { at: beats[6].start, lines: [2, 3] },
        ]}
        swaps={[{ line: 3, to: "// 3 2", at: beats[6].start }]}
        underlines={[
          { line: 0, text: "requests", color: BLUE, from: beats[0].start },
          { line: 1, text: "fixtureCodes", color: VIOLET, from: beats[1].start },
          { line: 1, text: "requests", color: BLUE, from: beats[1].start },
          { line: 2, text: "requests.length", color: BLUE, from: beats[5].start },
          { line: 2, text: "fixtureCodes.size", color: VIOLET, from: beats[5].start },
        ]}
      />
      <g opacity={enter(0)}>
        <Text x={1090} y={262} size={34} anchor="start" fill={BLUE}>
          requests
        </Text>
        <Card x={1090} y={290} label="画面" color={BLUE} />
        <Card x={1340} y={290} label="机" color={BLUE} />
        <Card
          x={1590}
          y={290}
          label="画面"
          color={BLUE}
          opacity={1 - 0.55 * enter(4)}
          outline={enter(4) > 0.5 ? PINK : undefined}
        />
      </g>
      <g opacity={enter(4)}>
        <Text x={1700} y={420} size={34} fill={RED}>
          ✕ 増えません
        </Text>
      </g>
      <g opacity={enter(1)}>
        <Text x={1090} y={560} size={34} anchor="start" fill={VIOLET}>
          fixtureCodes
        </Text>
        <rect
          x={1090}
          y={585}
          width={520}
          height={130}
          rx={18}
          fill="#f8f4ff"
          stroke={VIOLET}
          strokeWidth={4}
        />
      </g>
      <g opacity={enter(3)}>
        <Card x={1110} y={608} label="画面" color={BLUE} />
        <Card x={1360} y={608} label="机" color={BLUE} />
      </g>
      <g opacity={enter(5)}>
        <Text x={1350} y={790} size={44} fill={VIOLET}>
          size 2
        </Text>
      </g>
      <g opacity={enter(6)}>
        <Text x={1350} y={870} size={40} fill={BLUE}>
          length 3
        </Text>
        <Text x={1350} y={930} size={34}>
          Set のほうが少ない
        </Text>
      </g>
    </svg>
  );
}
