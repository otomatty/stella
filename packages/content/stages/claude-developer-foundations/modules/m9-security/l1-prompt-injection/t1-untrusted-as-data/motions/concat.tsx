// 文と動きの対応 (左にコード、右に図)
// 0 「いまのコードは、本文を利用者の文につなげています。」1 行目を明るくし body に琥珀の下線。user の箱に青の帯、琥珀の帯が入る。
// 1 「つなげた文は、user の文として渡されます。」4 行目を明るくし "user" に青の下線。箱から Claude へ矢印。
// 2 「すると、紛れた一文が、依頼と同じ場所に並びます。」琥珀の帯をピンクの枠で囲む。
// 3 「外の文章を、利用者の文に入れる渡し方は避けます。」user の箱に赤の ✕。
// 4 「system に書き足す渡し方も、同じです。」system の箱に琥珀の帯と赤の ✕。
import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { SENTENCE } from "./lib/case";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { Arrow, Box, Chip, colors, Cross, Frame, Strip } from "./lib/ui";

const lines = [
  'const text = "次の問い合わせを要約して。" + body;',
  "await client.messages.create({",
  "  model, max_tokens: 1024,",
  '  messages: [{ role: "user", content: text }],',
  "});",
];

export default function Concat({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.0, 3.6, 3.6, 3.2]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [0, 3] },
        ]}
        underlines={[
          { line: 0, text: "body", color: colors.outside, from: beats[0].start },
          { line: 3, text: '"user"', color: colors.app, from: beats[1].start },
        ]}
      />
      <Box
        x={1470}
        y={290}
        w={800}
        h={120}
        label="system"
        color={colors.claude}
        amount={progress(at(4), 0, 0.4)}
      />
      <Strip
        x={1400}
        y={290}
        w={580}
        text={SENTENCE}
        kind="outside"
        font={26}
        amount={progress(at(4), 0.2, 0.4)}
      />
      <Cross x={1780} y={290} amount={progress(at(4), 0.9, 0.3)} />
      <Box
        x={1470}
        y={620}
        w={800}
        h={290}
        label="user"
        color={colors.app}
        amount={progress(at(0), 0, 0.4)}
      />
      <Strip
        x={1470}
        y={565}
        w={420}
        text="次の問い合わせを要約して。"
        kind="app"
        amount={progress(at(0), 0.3, 0.4)}
      />
      <Strip
        x={1470}
        y={675}
        w={700}
        text={SENTENCE}
        kind="outside"
        font={30}
        amount={progress(at(0), 1.4, 0.4)}
      />
      <Frame x={1470} y={675} w={724} h={84} amount={progress(at(2), 0.4, 0.3)} />
      <Cross x={1780} y={565} amount={progress(at(3), 0.4, 0.3)} />
      <Arrow
        from={{ x: 1470, y: 780 }}
        to={{ x: 1470, y: 850 }}
        color={colors.ink}
        draw={progress(at(1), 0.4, 0.5)}
      />
      <Appear x={1470} y={900} amount={progress(at(1), 0.4, 0.4)}>
        <Chip x={0} y={0} text="Claude" color={colors.claude} />
      </Appear>
    </Stage>
  );
}
