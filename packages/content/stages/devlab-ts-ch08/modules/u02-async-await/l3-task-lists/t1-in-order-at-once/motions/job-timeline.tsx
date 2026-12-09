import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const calls = ["for (const job of jobs) {", "  results.push(await job());", "}"];
const all = ["const promises = jobs.map((job) => job());", "return await Promise.all(promises);"];
const left = 1070;
const scale = 1.25;
const parallelDuration = 300;
const requests = [
  { label: "取り寄せ", serialStart: 0, duration: 300, color: BLUE },
  { label: "印刷", serialStart: 300, duration: 200, color: VIOLET },
];

export default function JobTimeline({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const simultaneous = fadeAt(time, beats[1].start, 1);
  const elapsed = simultaneous * parallelDuration;
  const finish = fadeAt(time, beats[2].start, 0.4);
  const totals = fadeAt(time, beats[3].start, 0.4);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <Text x={120} y={180} anchor="start" size={42}>
        順に呼ぶ
      </Text>
      <CodePane
        x={120}
        y={220}
        width={830}
        time={time}
        lines={calls}
        lit={[{ at: beats[0].start, lines: [1] }]}
      />
      <Text x={120} y={485} anchor="start" size={42}>
        同時に呼ぶ
      </Text>
      <CodePane
        x={120}
        y={525}
        width={830}
        time={time}
        lines={all}
        lit={[
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
        ]}
      />
      {[0, 200, 300, 500].map((ms) => (
        <g key={ms}>
          <path d={`M${left + ms * scale} 220v500`} stroke="#d4d4dd" strokeWidth={2} />
          <Text x={left + ms * scale} y={195} size={28}>
            {ms} ms
          </Text>
        </g>
      ))}
      {requests.map(({ label, serialStart, duration, color }, index) => {
        const serial = fadeAt(time, beats[0].start + index * 0.8, 0.8);
        return (
          <g key={label}>
            <rect
              x={left + serialStart * scale}
              y={254}
              width={duration * scale * serial}
              height={62}
              rx={12}
              fill={color}
            />
            <Text
              x={left + (serialStart + duration / 2) * scale}
              y={296}
              size={31}
              fill="#fff"
              opacity={serial}
            >
              {label}
            </Text>
            <rect
              x={left}
              y={526 + index * 79}
              width={Math.min(elapsed, duration) * scale}
              height={62}
              rx={12}
              fill={color}
            />
            <Text
              x={left + (duration * scale) / 2}
              y={568 + index * 79}
              size={31}
              fill="#fff"
              opacity={simultaneous}
            >
              {label}
            </Text>
          </g>
        );
      })}
      <path
        d={`M${left + parallelDuration * scale} 517v165`}
        stroke={BLUE}
        strokeWidth={4}
        opacity={finish}
      />
      <Text x={left + 500 * scale} y={373} size={34} opacity={totals}>
        約 500 ms
      </Text>
      <Text x={left + parallelDuration * scale} y={752} size={34} opacity={totals}>
        約 300 ms
      </Text>
    </svg>
  );
}
