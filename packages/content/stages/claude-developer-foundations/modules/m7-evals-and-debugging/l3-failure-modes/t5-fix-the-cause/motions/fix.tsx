// 文と動きの対応 (左にメッセージを組み立てるコード、右にメッセージの札)
// 0 「メッセージを組み立てる場所を見ます。」全行を明るくする。右に user のメッセージの札 (行が 2 つ)。
// 1 「ここで、ツール結果のあとに、説明文を足しています。」5 行目を明るくし text に青い下線。右の青い行を囲む。
// 2 「説明文を外して、ツール結果だけを返します。」5 行目を空にする。右の青い行が消える。
// 3 「照会の機能は、そのまま残せます。」lookup_stock の札が出る。
// 4 「直したら、同じ照会で、案内が返るか確かめます。」Claude の札に緑の丸。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Box,
  CodePane,
  colors,
  Pill,
  progress,
  Record,
  Ring,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";

const LINES = [
  "const reply = {",
  '  role: "user",',
  "  content: [",
  "    toolResult,",
  '    { type: "text", text: "照会結果です" },',
  "  ],",
  "};",
];

export default function Fix({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = useSeconds();
  const gone = progress(at(2), 0.2, 0.4);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={30}
        y={260}
        width={1000}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2, 3, 4, 5, 6] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [0, 1, 2, 3, 4, 5, 6] },
        ]}
        underlines={[
          { line: 4, text: "text", color: colors.blue, from: beats[1].start, to: beats[2].start },
        ]}
        swaps={[{ line: 4, to: "", at: beats[2].start }]}
      />
      <Record
        x={1110}
        y={200}
        w={740}
        title="user のメッセージ"
        font={34}
        amount={progress(at(0), 0.2, 0.4)}
        rows={[
          { text: "tool_result", color: colors.violet },
          {
            text: 'text "照会結果です"',
            color: colors.blue,
            amount: 1 - gone,
            focus: progress(at(1), 0.3, 0.3) * (1 - gone),
          },
        ]}
      />
      <Pill
        x={1480}
        y={520}
        text="lookup_stock"
        fill={colors.violet}
        font={36}
        mono
        amount={progress(at(3), 0, 0.4)}
      />
      <Box
        x={1110}
        y={640}
        w={740}
        h={120}
        lines={["Claude: 案内が返る"]}
        font={38}
        amount={progress(at(4), 0, 0.4)}
      />
      <Ring x={1790} y={700} amount={progress(at(4), 0.4, 0.3)} r={26} />
    </Stage>
  );
}
