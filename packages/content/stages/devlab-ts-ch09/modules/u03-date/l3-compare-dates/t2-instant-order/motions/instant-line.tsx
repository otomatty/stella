import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, GRAY, GREEN, PINK, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const code = [
  "const nine = new Date(2026, 5 - 1, 12, 9);",
  "const eleven = new Date(2026, 5 - 1, 12, 11);",
  "console.log(nine.getTime() < eleven.getTime()); // true",
];
const left = 1060;
const right = 1840;
const axisY = 600;
const position = (hour: number) => left + 70 + ((hour - 9) / 2) * (right - left - 140);

export default function InstantLine({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const placed = fadeAt(time, beats[0].start, 0.8);
  const direction = fadeAt(time, beats[1].start, 0.5);
  const compare = fadeAt(time, beats[2].start, 0.5);
  const answer = fadeAt(time, beats[3].start, 0.4);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={60}
        y={230}
        width={940}
        fontSize={26}
        time={time}
        lines={code}
        lit={[{ at: beats[2].start, lines: [2] }]}
        underlines={[
          { line: 0, text: "nine", color: BLUE, from: beats[0].start },
          { line: 1, text: "eleven", color: VIOLET, from: beats[0].start },
        ]}
      />
      <Text x={(left + right) / 2} y={300} size={40} opacity={placed}>
        getTime の数の線
      </Text>
      <path d={`M${left} ${axisY}H${right}`} stroke="#9a9aa8" strokeWidth={6} opacity={placed} />
      {[9, 10, 11].map((hour) => (
        <g key={hour} opacity={placed}>
          <path d={`M${position(hour)} ${axisY - 14}v28`} stroke="#9a9aa8" strokeWidth={4} />
          <Text x={position(hour)} y={axisY + 56} size={32} fill={GRAY}>
            {`${hour}時`}
          </Text>
        </g>
      ))}
      <g opacity={placed}>
        <circle cx={position(9)} cy={axisY} r={26} fill={BLUE} />
        <Text x={position(9)} y={axisY - 52} size={38} fill={BLUE}>
          nine
        </Text>
        <circle cx={position(11)} cy={axisY} r={26} fill={VIOLET} />
        <Text x={position(11)} y={axisY - 52} size={38} fill={VIOLET}>
          eleven
        </Text>
      </g>
      <g opacity={direction}>
        <path d={`M${left + 20} ${axisY + 130}H${right - 20}`} stroke={GRAY} strokeWidth={5} />
        <path d={`M${right - 20} ${axisY + 130}l-24 -14v28z`} fill={GRAY} />
        <Text x={left + 20} y={axisY + 190} anchor="start" size={32} fill={GRAY}>
          数が小さい 前
        </Text>
        <Text x={right - 20} y={axisY + 190} anchor="end" size={32} fill={GRAY}>
          数が大きい 後
        </Text>
      </g>
      <g opacity={compare}>
        <circle cx={position(9)} cy={axisY} r={36} fill="none" stroke={PINK} strokeWidth={7} />
        <circle cx={position(11)} cy={axisY} r={36} fill="none" stroke={PINK} strokeWidth={7} />
        <Text x={(position(9) + position(11)) / 2} y={axisY - 90} size={46} fill={PINK}>
          nine の数が eleven の数より小さい
        </Text>
      </g>
      <g opacity={answer}>
        <rect
          x={(left + right) / 2 - 130}
          y={850}
          width={260}
          height={80}
          rx={16}
          fill="#fff"
          stroke={GREEN}
          strokeWidth={5}
        />
        <Text x={(left + right) / 2} y={906} size={52} fill={GREEN}>
          true
        </Text>
      </g>
    </svg>
  );
}
