// 文と動きの対応 (左にコード、右に取得できる宛先)
// 0 「URL を取得するツールには、allowed_domains を書けます。」2 行目を明るくし、右に宛先の箱。
// 1 「ここに書いた宛先だけが、取得できます。」宛先に ○、外の宛先に ✕。
// 2 「書くのは、業務に要る宛先だけです。」宛先の箱を枠で囲む。
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { progress, Stage, useBeats } from "./lib/shared";
import { Box, Check, colors, Cross, Frame, MONO } from "./lib/ui";

const lines = [
  "{",
  '  "type": "web_fetch_20250910",',
  '  "allowed_domains": ["docs.example.com"]',
  "}",
];

export default function Domains({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 3.0, 3.0]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={400}
        width={976}
        time={frame / fps}
        lit={[{ at: beats[0].start, lines: [2] }]}
      />
      <Box
        x={1450}
        y={420}
        w={640}
        h={120}
        label="取得できる宛先"
        color={colors.green}
        amount={progress(at(0), 1.0, 0.5)}
      >
        <text
          y={12}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={36}
          fontWeight={600}
          fill={colors.ink}
        >
          docs.example.com
        </text>
      </Box>
      <Frame x={1450} y={420} w={664} h={144} amount={progress(at(2), 0.3, 0.3)} />
      <Check x={1085} y={420} amount={progress(at(1), 0.2, 0.3)} />
      <Box
        x={1450}
        y={700}
        w={640}
        h={120}
        color={colors.outside}
        dash
        amount={progress(at(1), 0.5, 0.4)}
      >
        <text y={12} textAnchor="middle" fontSize={36} fontWeight={600} fill={colors.ink}>
          外の宛先
        </text>
      </Box>
      <Cross x={1085} y={700} amount={progress(at(1), 1.2, 0.3)} size={20} />
    </Stage>
  );
}
