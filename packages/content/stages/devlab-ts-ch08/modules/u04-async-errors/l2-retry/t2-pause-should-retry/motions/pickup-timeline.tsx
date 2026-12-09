import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { Text } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "try {",
  "  return await job();",
  "} catch (error) {",
  "  if (!shouldRetry(error)) throw error;",
  "  lastError = error;",
  "  if (attempt < max) await pause(ms);",
  "}",
  "// ループを抜けたら最後の失敗を投げる",
  "throw lastError;",
];
const points = [
  { x: 1040, label: "1 回目" },
  { x: 1390, label: "2 回目" },
  { x: 1740, label: "3 回目" },
];
const blue = "#176486";
const violet = "#6544b2";

export default function PickupTimeline({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const [intro, first, second, success, exhausted] = beats;
  if (!intro || !first || !second || !success || !exhausted) return null;

  const finished = fadeAt(time, success.start);
  const alternate = fadeAt(time, exhausted.start);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={70}
        y={250}
        width={868}
        fontSize={26}
        time={time}
        lines={lines}
        lit={[
          { at: intro.start, lines: [5] },
          { at: first.start, lines: [5] },
          { at: second.start, lines: [5] },
          { at: success.start, lines: [1] },
          { at: exhausted.start, lines: [8] },
        ]}
        underlines={[
          { line: 5, text: "pause(ms)", color: blue, from: first.start, to: success.start },
        ]}
      />
      <path d="M1040 485 H1740" stroke="#d1c8e3" strokeWidth={4} />
      {points.map(({ x, label }) => (
        <g key={label}>
          <circle cx={x} cy={485} r={10} fill={violet} />
          <Text x={x} y={430} size={32} fill={violet}>
            {label}
          </Text>
        </g>
      ))}
      {[first, second].map(({ start }, index) => {
        const left = 1040 + index * 350;
        const visible = fadeAt(time, start);
        return (
          <g key={start} opacity={visible}>
            <Text x={left} y={550} size={34} fill={violet}>
              失敗
            </Text>
            <path
              d={`M${left + 24} 485 H${left + 24 + 302 * visible}`}
              stroke={blue}
              strokeWidth={8}
              strokeLinecap="round"
            />
            <Text x={left + 175} y={627} size={32} fill={blue}>
              100 ms 待つ
            </Text>
          </g>
        );
      })}
      <g opacity={finished * (1 - alternate)}>
        <Text x={1740} y={550} size={34} fill={blue}>
          成功
        </Text>
        <Text x={1740} y={627} size={32} fill={blue}>
          取り寄せ票21
        </Text>
      </g>
      <g opacity={alternate}>
        <Text x={1740} y={550} size={34} fill={violet}>
          失敗
        </Text>
        <Text x={1740} y={627} size={32} fill={violet}>
          待たずに投げる
        </Text>
      </g>
    </svg>
  );
}
