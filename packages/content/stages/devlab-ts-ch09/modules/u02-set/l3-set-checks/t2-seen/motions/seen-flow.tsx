import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, GREEN, INK, PINK, RED, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "const visitedCodes = new Set<string>();",
  "const chosenCodes: string[] = [];",
  'for (const code of ["R2", "R1", "R2"]) {',
  "  if (visitedCodes.has(code)) continue;",
  "  visitedCodes.add(code);",
  "  chosenCodes.push(code);",
  "}",
  "console.log(chosenCodes);",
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
        width={200}
        height={74}
        rx={14}
        fill="#fff"
        stroke={outline ?? color}
        strokeWidth={outline ? 8 : 4}
      />
      <Text x={x + 100} y={y + 50} size={36} fill={color}>
        {label}
      </Text>
    </g>
  );
}

export default function SeenFlow({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const enter = (index: number) => fadeAt(time, beats[index].start, 0.5);
  const at = (index: number) => time >= beats[index].start;
  // 読んでいる票の位置 (0 始まり)。読み始める前は -1。
  const current = at(6) ? 2 : at(5) ? 1 : at(3) ? 0 : -1;
  const xs = [1090, 1330, 1570];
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
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [4, 5] },
          { at: beats[5].start, lines: [3, 4, 5] },
          { at: beats[6].start, lines: [3] },
          { at: beats[7].start, lines: [3] },
          { at: beats[8].start, lines: [7, 8] },
        ]}
        swaps={[{ line: 8, to: "// [ 'R2', 'R1' ]", at: beats[8].start }]}
        underlines={[
          { line: 0, text: "visitedCodes", color: VIOLET, from: beats[0].start },
          { line: 1, text: "chosenCodes", color: BLUE, from: beats[1].start },
          { line: 3, text: "visitedCodes", color: VIOLET, from: beats[3].start },
          { line: 4, text: "visitedCodes", color: VIOLET, from: beats[3].start },
          { line: 5, text: "chosenCodes", color: BLUE, from: beats[3].start },
        ]}
      />
      <g opacity={enter(2)}>
        <Text x={1090} y={262} size={34} anchor="start">
          予約票
        </Text>
        <Card x={xs[0]} y={285} label="R2" color={INK} outline={current === 0 ? PINK : undefined} />
        <Card x={xs[1]} y={285} label="R1" color={INK} outline={current === 1 ? PINK : undefined} />
        <Card
          x={xs[2]}
          y={285}
          label="R2"
          color={INK}
          outline={current === 2 ? PINK : undefined}
          opacity={at(7) ? 0.45 : 1}
        />
      </g>
      <g opacity={enter(3)}>
        <Text x={1090} y={420} size={34} anchor="start" fill={at(6) ? RED : GREEN}>
          {at(6) ? "has は true" : "has は false"}
        </Text>
      </g>
      <g opacity={enter(7)}>
        <Text x={1810} y={420} size={34} fill={RED}>
          ✕ 飛ばす
        </Text>
      </g>
      <g opacity={enter(0)}>
        <Text x={1090} y={510} size={34} anchor="start" fill={VIOLET}>
          visitedCodes
        </Text>
        <rect
          x={1090}
          y={530}
          width={520}
          height={110}
          rx={18}
          fill="#f8f4ff"
          stroke={VIOLET}
          strokeWidth={4}
        />
      </g>
      <g opacity={enter(4)}>
        <Card x={1110} y={548} label="R2" color={VIOLET} />
      </g>
      <g opacity={enter(5)}>
        <Card x={1330} y={548} label="R1" color={VIOLET} />
      </g>
      <g opacity={enter(1)}>
        <Text x={1090} y={710} size={34} anchor="start" fill={BLUE}>
          chosenCodes
        </Text>
        <rect
          x={1090}
          y={730}
          width={520}
          height={110}
          rx={18}
          fill="#f4f8ff"
          stroke={BLUE}
          strokeWidth={4}
        />
      </g>
      <g opacity={enter(4)}>
        <Card x={1110} y={748} label="R2" color={BLUE} />
      </g>
      <g opacity={enter(5)}>
        <Card x={1330} y={748} label="R1" color={BLUE} />
      </g>
    </svg>
  );
}
