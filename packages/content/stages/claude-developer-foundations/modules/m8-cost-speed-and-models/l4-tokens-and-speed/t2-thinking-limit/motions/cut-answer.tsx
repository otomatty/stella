// 文と動きの対応 (左にリクエストのコード、右に注文サポートの返事)
// 0 「注文サポートで、再配達の問い合わせに、よく考えて答えさせたいと思います。」右に問い合わせの灰色の吹き出し。コードは全行を見せる。
// 1 「そこで、effort を high に上げました。」5 行目を明るくし、medium を high に書き換える。effort に青の下線。
// 2 「max_tokens は、前のままです。」3 行目を明るくする。
// 3 「すると、答えが途中で切れてしまいました。」コードは薄くし、紫の返事の吹き出しが文の途中で終わり、ピンクの切れ目が付く。
// 4 「なぜ切れたのでしょうか。」ピンクの「?」。3 行目を明るくする。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Chip, colors, progress, Question, Stage, useBeats, useSeconds } from "./lib/kit";

const LINES = [
  "response = client.messages.create(",
  '    model="claude-opus-5-5",',
  "    max_tokens=4096,",
  "    messages=messages,",
  '    output_config={"effort": "medium"},',
  ")",
];
const REPLY = ["再配達は、マイページの", "受け取り日の変更から", "お申し込み"];

export default function CutAnswer({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const reply = progress(at(3), 0, 0.5);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={300}
        width={976}
        fontSize={36}
        time={time}
        lit={[
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [] },
          { at: beats[4].start, lines: [2] },
        ]}
        underlines={[
          {
            line: 4,
            text: "effort",
            color: colors.think,
            from: beats[1].start,
            to: beats[2].start,
          },
        ]}
        swaps={[{ line: 4, to: '    output_config={"effort": "high"},', at: beats[1].start }]}
      />
      <Chip
        x={1440}
        y={240}
        lines={["再配達の問い合わせ"]}
        fill={colors.gray}
        color={colors.ink}
        w={560}
        font={32}
        amount={progress(at(0), 0.2, 0.5)}
      />
      <Appear x={1440} y={560} amount={reply}>
        <rect x={-280} y={-120} width={560} height={240} rx={22} fill={colors.answer} />
        {REPLY.map((line, row) => (
          <text key={line} x={-240} y={-50 + row * 56} fontSize={36} fontWeight={600} fill="white">
            {line}
          </text>
        ))}
        <rect x={80} y={42} width={12} height={52} rx={6} fill={colors.accent} />
      </Appear>
      <Chip
        x={1440}
        y={800}
        lines={["答えが途中で切れた"]}
        fill="white"
        color={colors.ink}
        stroke={colors.accent}
        w={460}
        font={30}
        amount={progress(at(3), 0.6, 0.4)}
      />
      <Question x={1790} y={330} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
