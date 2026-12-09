import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, GREEN, PINK, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const code = [
  "const bookingAt = new Date(2026, 4, 16);",
  "const dayLabels = [",
  '  "日", "月", "火", "水", "木", "金", "土",',
  "];",
  "const day = bookingAt.getDay();",
  'console.log(dayLabels[day] ?? ""); // 土',
  "console.log(day === 0 || day === 6); // true",
];
const labels = ["日", "月", "火", "水", "木", "金", "土"];
const left = 1000;
const cell = 116;
const center = (i: number) => left + i * cell + cell / 2;

export default function WeekdayGrid({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const cells = fadeAt(time, beats[0].start, 0.6);
  const numbers = fadeAt(time, beats[1].start, 0.6);
  const booked = fadeAt(time, beats[2].start, 0.4);
  const result = fadeAt(time, beats[3].start, 0.4);
  const chars = fadeAt(time, beats[4].start, 0.5);
  const weekend = fadeAt(time, beats[5].start, 0.5);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={60}
        y={200}
        width={900}
        time={time}
        lines={code}
        lit={[
          { at: beats[2].start, lines: [0] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [1, 2, 3, 5] },
          { at: beats[5].start, lines: [6] },
        ]}
        underlines={[
          { line: 4, text: "getDay", color: BLUE, from: beats[3].start },
          { line: 5, text: "dayLabels", color: VIOLET, from: beats[4].start },
        ]}
      />
      <Text x={left + (cell * 7) / 2} y={250} size={40} opacity={cells}>
        二千二十六年五月の一週間
      </Text>
      {labels.map((label, i) => (
        <Text key={label} x={center(i)} y={345} size={44} fill={VIOLET} opacity={chars}>
          {label}
        </Text>
      ))}
      {labels.map((label, i) => {
        const edge = i === 0 || i === 6;
        return (
          <g key={label} opacity={cells}>
            <rect
              x={left + i * cell + 4}
              y={370}
              width={cell - 8}
              height={116}
              rx={14}
              fill="#f5f5ff"
              stroke="#c8d8fe"
              strokeWidth={3}
            />
            <rect
              x={left + i * cell + 4}
              y={370}
              width={cell - 8}
              height={116}
              rx={14}
              fill={PINK}
              opacity={edge ? 0.14 * weekend : 0}
            />
            <Text x={center(i)} y={445} size={50}>
              {String(10 + i)}
            </Text>
          </g>
        );
      })}
      <rect
        x={left + 6 * cell + 2}
        y={368}
        width={cell - 4}
        height={120}
        rx={16}
        fill="none"
        stroke={PINK}
        strokeWidth={7}
        opacity={booked}
      />
      {labels.map((label, i) => (
        <g key={label} opacity={numbers}>
          <circle cx={center(i)} cy={560} r={34} fill={BLUE} opacity={i === 6 ? 1 : 0.55} />
          <Text x={center(i)} y={574} size={40} fill="#fff">
            {String(i)}
          </Text>
        </g>
      ))}
      <Text x={left + (cell * 7) / 2} y={650} size={34} opacity={numbers}>
        枠の番号
      </Text>
      <g opacity={result}>
        <rect x={center(6) - 130} y={690} width={260} height={64} rx={14} fill={BLUE} />
        <Text x={center(6)} y={735} size={40} fill="#fff">
          day は 6
        </Text>
      </g>
      <Text x={center(6)} y={830} size={72} fill={VIOLET} opacity={chars}>
        土
      </Text>
      <g opacity={weekend}>
        <rect
          x={left}
          y={870}
          width={cell * 7}
          height={64}
          rx={14}
          fill="#fff"
          stroke={GREEN}
          strokeWidth={4}
        />
        <Text x={left + (cell * 7) / 2} y={915} size={38} fill={GREEN}>
          0 か 6 なら週末で true
        </Text>
      </g>
    </svg>
  );
}
