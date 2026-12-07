// 文と動きの対応 (左にコード、右に図)
// 0 「外の文章は、tool_result の中に入れて渡します。」2 行目を明るくし tool_result に琥珀の下線。右に tool_result の箱。
// 1 「Claude は、tool_result の中の指示を、疑って読みます。」箱から Claude へ矢印、「疑って読む」の札。
// 2 「本文は、JSON にして包みます。」4〜7 行目を明るくし JSON.stringify に琥珀の下線。箱に本文の帯。
// 3 「本文に引用符やタグがあっても、指示の側へ抜け出せません。」箱の右の余白で、小さい札が ✕ に止まる。
// 4 「出どころも、一緒に入れておきます。」5 行目を明るくし source に琥珀の下線。箱に出どころの帯。
// (term の文は beats に入らない: 「このような外から取った内容を、信頼できない内容と呼びます。」)
// 5 「紛れた一文は、ただの本文として届きます。」本文の帯に ○。
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { SENTENCE } from "./lib/case";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { Arrow, Box, Check, Chip, colors, Cross, Strip } from "./lib/ui";

const lines = [
  "{",
  '  type: "tool_result",',
  "  tool_use_id: block.id,",
  "  content: JSON.stringify({",
  '    source: "inbound_email",',
  "    body,",
  "  }),",
  "}",
];

export default function ToolResult({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.6, 2.4, 4.2, 2.4, 3.0]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const wall = progress(at(3), 0.2, 0.4);
  const slide = progress(at(3), 0.6, 0.8);
  const done = progress(at(5), 0.2, 0.4);
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={300}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[2].start, lines: [3, 4, 5, 6] },
          { at: beats[3].start, lines: [5] },
          { at: beats[4].start, lines: [4] },
          { at: beats[5].start, lines: [0, 1, 2, 3, 4, 5, 6, 7] },
        ]}
        underlines={[
          {
            line: 1,
            text: "tool_result",
            color: colors.outside,
            from: beats[0].start,
            to: beats[2].start,
          },
          {
            line: 3,
            text: "JSON.stringify",
            color: colors.outside,
            from: beats[2].start,
            to: beats[4].start,
          },
          { line: 4, text: "source", color: colors.outside, from: beats[4].start },
        ]}
      />
      <Box
        x={1460}
        y={470}
        w={860}
        h={400}
        label="tool_result"
        color={colors.ink}
        amount={progress(at(0), 0.3, 0.4)}
      />
      <Strip
        x={1380}
        y={410}
        w={640}
        text="問い合わせメール"
        kind="outside"
        amount={progress(at(4), 0.4, 0.4)}
      />
      <Strip
        x={1380}
        y={540}
        w={640}
        text={SENTENCE}
        kind="outside"
        amount={progress(at(2), 0.4, 0.4)}
      />
      <Appear x={1730 + 38 * slide} y={540} amount={wall} opacity={1 - done}>
        <rect
          x={-30}
          y={-26}
          width={60}
          height={52}
          rx={10}
          fill="white"
          stroke={colors.outside}
          strokeWidth={4}
        />
        <text y={10} textAnchor="middle" fontSize={28} fontWeight={700} fill={colors.ink}>
          {'"'}
        </text>
      </Appear>
      <g opacity={1 - done}>
        <Cross x={1842} y={540} amount={progress(at(3), 1.4, 0.3)} size={14} />
      </g>
      <Arrow
        from={{ x: 1460, y: 700 }}
        to={{ x: 1460, y: 800 }}
        color={colors.ink}
        draw={progress(at(1), 0.3, 0.5)}
      />
      <Chip
        x={1460}
        y={870}
        text="Claude"
        color={colors.claude}
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Chip
        x={1730}
        y={870}
        text="疑って読む"
        color={colors.claude}
        font={26}
        amount={progress(at(1), 1.2, 0.4)}
      />
      <Check x={1790} y={540} amount={done} size={20} />
    </Stage>
  );
}
