import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, GREEN, LINE, RED, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "function checkAll(list: number[]): void {",
  "  const failures = collectFailures(list);",
  "  if (failures.length > 0) {",
  "    throw new AggregateError(",
  '      failures, "予約を確認してください");',
  "  }",
  "}",
];

const chips = [
  { x: 1090, text: "10 分", color: RED },
  { x: 1330, text: "60 分", color: GREEN },
  { x: 1570, text: "150 分", color: RED },
];

export default function Bundle({ beats }: MotionProps) {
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
        fontSize={26}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [1, 2] },
          { at: beats[2].start, lines: [3, 4] },
          { at: beats[3].start, lines: [3] },
        ]}
        underlines={[{ line: 3, text: "AggregateError", color: VIOLET, from: beats[2].start }]}
      />
      <g opacity={enter(0)}>
        {chips.map((chip) => (
          <g key={chip.text}>
            <rect
              x={chip.x}
              y={240}
              width={200}
              height={90}
              rx={45}
              fill="#fff"
              stroke={chip.color}
              strokeWidth={5}
            />
            <Text x={chip.x + 100} y={302} size={36} fill={chip.color}>
              {chip.text}
            </Text>
          </g>
        ))}
      </g>
      <g opacity={enter(1)}>
        <path
          d="M1190 336v64m-15-18 15 18 15-18M1670 336v64m-15-18 15 18 15-18"
          fill="none"
          stroke={RED}
          strokeWidth={6}
        />
        <rect
          x={1090}
          y={410}
          width={680}
          height={130}
          rx={18}
          fill="#fff"
          stroke={BLUE}
          strokeWidth={5}
        />
        <Text x={1180} y={460} size={30} fill={BLUE}>
          failures
        </Text>
        <rect x={1260} y={475} width={200} height={50} rx={25} fill={RED} />
        <rect x={1490} y={475} width={200} height={50} rx={25} fill={RED} />
      </g>
      <g opacity={enter(2)}>
        <path d="M1430 546v64m-15-18 15 18 15-18" fill="none" stroke={LINE} strokeWidth={6} />
        <rect
          x={1090}
          y={620}
          width={680}
          height={150}
          rx={18}
          fill="#fff"
          stroke={VIOLET}
          strokeWidth={5}
        />
        <Text x={1430} y={682} size={38} fill={VIOLET}>
          AggregateError
        </Text>
        <Text x={1430} y={738} size={30}>
          予約を確認してください
        </Text>
      </g>
      <Text x={1430} y={880} size={36} fill={VIOLET} opacity={enter(3)}>
        errors に 2 件、1 つの例外で届く
      </Text>
    </svg>
  );
}
