// 文と動きの対応 (左にコード、右に履歴の枠。コードは 5 行)
// 0 「返ってきた止まった理由を、まず確かめます。」1 行目を明るくする。右上に応答の札 (紫の要約と青の stop_reason)。
// 1 「理由が compaction なら、要約が書けています。」応答の青の札を囲む。
// 2 「次に、履歴を、この要約だけに置き換えます。」2〜5 行目を明るくする。履歴の灰色の札 4 つが薄くなり、紫の札が枠に入る。
// 3 「古いやり取りは、履歴から消えました。」紫の札を囲む。
// 4 「次の質問は、この要約のあとに続けます。」紫の札の下に質問 3 の札。
// 5 「枠の中は、要約と新しい質問だけです。」枠の ○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Summary, Turn } from "./lib/hist";
import {
  Blk,
  colors,
  flight,
  Mark,
  MONO,
  progress,
  Stage,
  useBeats,
  useSeconds,
  Win,
} from "./lib/kit";

const LINES = [
  'if summary.stop_reason == "compaction":',
  "    history = [{",
  '        "role": "assistant",',
  '        "content": summary.content,',
  "    }]",
];

export default function Swap({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const card = progress(at(0), 0, 0.5);
  const reasonFocus = progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.3));
  const clear = progress(at(2), 0, 0.5);
  const fly = progress(at(2), 0.2, 0.8);
  const hold = progress(at(3), 0, 0.3) * (1 - progress(at(4), 0, 0.3));
  const next = progress(at(4), 0, 0.4);
  const done = progress(at(5), 0, 0.4);
  const from = { x: 1650, y: 215 };
  const to = { x: 1100, y: 175 };
  const arc = flight(from, to, fly, 60);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={300}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[2].start, lines: [1, 2, 3, 4] },
        ]}
        underlines={[
          { line: 3, text: "summary.content", color: colors.violet, from: beats[2].start },
        ]}
      />
      <Win x={1080} y={150} w={520} h={560} title="履歴">
        {[0, 1, 2, 3].map((i) => (
          <Turn key={i} index={i} x={1100} y={175 + i * 92} w={480} opacity={1 - clear} />
        ))}
        {fly >= 1 ? <Summary x={1100} y={175} w={480} h={110} focus={hold} /> : null}
        <Turn index={2} label="質問 3" x={1100} y={305} w={480} amount={next} />
      </Win>
      {fly < 1 ? (
        <Summary x={arc.x} y={arc.y} w={fly > 0 ? 240 + 240 * fly : 240} h={110} amount={card} />
      ) : null}
      <text
        x={1650}
        y={340}
        fontFamily={MONO}
        fontSize={26}
        fontWeight={600}
        fill={colors.blue}
        opacity={card * (1 - fly)}
      >
        stop_reason
      </text>
      <Blk
        x={1650}
        y={360}
        w={240}
        h={80}
        lines={["compaction"]}
        mono
        fill={colors.blue}
        ink="white"
        amount={card}
        opacity={1 - fly}
        focus={reasonFocus}
      />
      <Mark kind="ok" x={1560} y={120} amount={done} />
    </Stage>
  );
}
