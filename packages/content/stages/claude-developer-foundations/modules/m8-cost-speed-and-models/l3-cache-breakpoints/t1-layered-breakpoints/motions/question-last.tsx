// 文と動きの対応 (左にコード、右に積み重ね。コードは 3 行で、書き換えない)
// 0 「質問の末尾にも区切りを置いたとします。」3 行目 (cache_control) を明るくし、質問の下に区切りが出る。
// 1 「質問は、リクエストごとに変わります。」質問のブロックに「毎回変わる」の札。
// 2 「区切りまでの内容が毎回変わるので、次回は一致しません。」区切りの下に赤い ✕。
// 3 「区切りは、変わらない前半の末尾に置きます。」質問の区切りが薄くなり、規則の下に区切りが出る。
// 4 「区切りは、4 か所まで置けます。」積み重ねの横に、4 つの枠のうち 1 つが埋まった札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Chip, colors, Stage, progress, useBeats, useSeconds } from "./lib/kit";
import { BLOCK_W, boundary, Flag, midOf, Stack } from "./lib/stack";

const X0 = 1230;
const LINES = [
  'messages: [{ role: "user",',
  '  content: [{ type: "text", text: question,',
  '    cache_control: { type: "ephemeral" } }] }],',
];

export default function QuestionLast({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const moved = progress(at(3), 0, 0.4);
  const ng = progress(at(2), 0, 0.4) * (1 - moved);
  const slots = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={420}
        width={940}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [1] },
          { at: beats[3].start, lines: [0, 1, 2] },
        ]}
        underlines={[{ line: 1, text: "question", color: colors.blue, from: beats[1].start }]}
      />
      <Stack x0={X0} amounts={[1, 1, 1, 1]} />
      <Flag x0={X0} at={3} amount={progress(at(0), 0.1, 0.4) * (1 - moved * 0.7)} />
      <Chip
        x={X0 + BLOCK_W + 120}
        y={midOf(3)}
        text="毎回変わる"
        font={26}
        pad={20}
        h={44}
        amount={progress(at(1), 0, 0.4)}
      />
      <Appear x={X0 + BLOCK_W + 50} y={boundary(3)} amount={ng}>
        <path
          d="M -18 -18 L 18 18 M 18 -18 L -18 18"
          fill="none"
          stroke={colors.red}
          strokeWidth={6}
          strokeLinecap="round"
        />
      </Appear>
      <Flag x0={X0} at={2} amount={moved} />
      <Appear x={X0 + 180} y={820} amount={slots}>
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={-140 + i * 72}
            y={-26}
            width={56}
            height={52}
            rx={10}
            fill={i === 0 ? colors.ink : "white"}
            stroke={colors.ink}
            strokeWidth={3}
          />
        ))}
      </Appear>
    </Stage>
  );
}
