import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { Text } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "try {",
  "  const res = await fetch(url);",
  '  if (!res.ok) throw new Error(`HTTP ${res.status}`);',
  "  const data: unknown = await res.json();",
  "  return data;",
  "} catch {",
  "  return undefined;",
  "}",
];

const failures = [
  { line: 1, word: "fetch", label: "通信の失敗", y: 242 },
  { line: 2, word: "ok", label: "404 の返事", y: 378 },
  { line: 3, word: "json", label: "壊れた本文", y: 514 },
];

const purple = "#6544b2";

export default function OneCatch({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const arrival = fadeAt(time, beats[4].start);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={90}
        y={220}
        width={1000}
        time={time}
        lines={lines}
        lit={[
          { at: beats[0].start, lines: [0] },
          ...failures.map(({ line }, index) => ({ at: beats[index + 1].start, lines: [line] })),
          { at: beats[4].start, lines: [6] },
        ]}
        underlines={failures.map(({ line, word }, index) => ({
          line,
          text: word,
          color: purple,
          from: beats[index + 1].start,
        }))}
      />
      {failures.map(({ label, y }, index) => {
        const visible = fadeAt(time, beats[index + 1].start);
        return (
          <g key={label} opacity={visible}>
            <rect x={1160} y={y - 40} width={290} height={80} rx={12} fill="#efe9fd" />
            <Text x={1305} y={y + 12} size={35} fill={purple}>
              {label}
            </Text>
            <path
              d={`M1450 ${y} H1530 V646`}
              fill="none"
              stroke={purple}
              strokeWidth={4}
            />
          </g>
        );
      })}
      <g opacity={arrival}>
        <path d="M1530 646v28m-10-12 10 12 10-12" fill="none" stroke={purple} strokeWidth={4} />
        <rect x={1290} y={674} width={480} height={85} rx={12} fill={purple} />
        <Text x={1530} y={729} size={36} fill="#fff">
          catch で undefined を返す
        </Text>
      </g>
    </svg>
  );
}
