import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, GRAY, GREEN, PINK, Text } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const code = [
  "const endDay = new Date(2026, 5, 0);",
  "console.log(endDay.getMonth() + 1, endDay.getDate());",
];
const weekdays = ["日", "月", "火", "水", "木", "金", "土"];
const may = [24, 25, 26, 27, 28, 29, 30];
const second = [31, 1, 2, 3, 4, 5, 6];
const left = 1010;
const cell = 120;
const rowA = 360;
const rowB = 490;
const center = (i: number) => left + i * cell + cell / 2;

export default function MonthCalendar({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const june = fadeAt(time, beats[0].start, 0.5);
  const zero = fadeAt(time, beats[1].start, 0.5);
  const maySide = fadeAt(time, beats[2].start, 0.5);
  const output = fadeAt(time, beats[3].start, 0.4);
  const days = [
    ...may.map((d) => ({ d, i: may.indexOf(d), row: rowA, may: true })),
    ...second.map((d, i) => ({ d, i, row: rowB, may: i === 0 })),
  ];
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={60}
        y={260}
        width={940}
        fontSize={28}
        time={time}
        lines={code}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[3].start, lines: [1] },
        ]}
        underlines={[
          { line: 0, text: "5,", color: BLUE, from: beats[0].start },
          { line: 0, text: "0)", color: PINK, from: beats[1].start },
        ]}
      />
      <Text x={left + (cell * 7) / 2} y={250} size={40}>
        五月の終わりと六月の始まり
      </Text>
      {weekdays.map((label, i) => (
        <Text key={label} x={center(i)} y={335} size={34} fill={GRAY}>
          {label}
        </Text>
      ))}
      {days.map(({ d, i, row, may: isMay }) => (
        <g key={`${row}-${d}`}>
          <rect
            x={left + i * cell + 4}
            y={row}
            width={cell - 8}
            height={114}
            rx={14}
            fill={isMay ? "#ececf2" : "#f5f5ff"}
            stroke={isMay ? "#d4d4dd" : "#c8d8fe"}
            strokeWidth={3}
          />
          <Text x={center(i)} y={row + 72} size={46} fill={isMay ? GRAY : "#16161a"}>
            {String(d)}
          </Text>
        </g>
      ))}
      <rect
        x={left + cell + 2}
        y={rowB - 2}
        width={cell - 4}
        height={118}
        rx={16}
        fill="none"
        stroke={BLUE}
        strokeWidth={7}
        opacity={june}
      />
      <Text x={center(1)} y={rowB + 170} size={36} fill={BLUE} opacity={june}>
        1 日
      </Text>
      <rect
        x={left + 2}
        y={rowB - 2}
        width={cell - 4}
        height={118}
        rx={16}
        fill="none"
        stroke={PINK}
        strokeWidth={7}
        opacity={zero}
      />
      <Text x={center(0)} y={rowB + 170} size={36} fill={PINK} opacity={zero}>
        0 日
      </Text>
      <path
        d={`M${center(1) - 40} ${rowB + 140}H${center(0) + 40}`}
        stroke={PINK}
        strokeWidth={6}
        opacity={zero}
      />
      <path d={`M${center(0) + 40} ${rowB + 140}l24 -14v28z`} fill={PINK} opacity={zero} />
      <Text x={center(0)} y={rowB + 235} size={34} fill={PINK} opacity={maySide}>
        五月三十一日
      </Text>
      <g opacity={output}>
        <rect
          x={left + 190}
          y={800}
          width={460}
          height={84}
          rx={16}
          fill="#fff"
          stroke={GREEN}
          strokeWidth={5}
        />
        <Text x={left + 420} y={858} size={46} fill={GREEN}>
          5 31
        </Text>
      </g>
    </svg>
  );
}
