// 文と動きの対応 (左にコード、右に図)
// 0 「機能のほかにも、確かめる項目が 3 つあります。」右に Google Cloud と Amazon Bedrock の見出し。
// 1 「1 つ目は、モデル ID です。」2 行目を明るくし model に紫でなく緑の下線 (Google Cloud の色)。1 行目の項目の札と Google Cloud の欄。
// 2 「Bedrock では、接頭辞とモデル ID を、ピリオドでつなぎます。」2 行目を Bedrock の ID に書き換える。Amazon Bedrock の欄が出る。
// 3 「この ID が、Bedrock へ送る model の値です。」2 行目のまま。Bedrock の欄をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, ItemsTable, progress, Stage, useBeats, useTime } from "./lib/kit";

const lines = [
  "response = client.messages.create(",
  '    model="claude-opus-5-5",',
  "    max_tokens=1024,",
];

export default function ModelId({ beats }: MotionProps) {
  const time = useTime();
  const at = useBeats(beats, [3.0, 2.6, 4.2, 3.4]);
  const frame = progress(at(3), 0.2, 0.3);
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={400}
        width={976}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[1].start, lines: [1] },
          { at: beats[3].start, lines: [1] },
        ]}
        underlines={[
          {
            line: 1,
            text: "claude-opus-5-5",
            color: colors.green,
            from: beats[1].start,
            to: beats[2].start,
          },
          {
            line: 1,
            text: "global.anthropic.claude-opus-5-5",
            color: colors.violet,
            from: beats[2].start,
          },
        ]}
        swaps={[
          { line: 1, to: '    model="global.anthropic.claude-opus-5-5",', at: beats[2].start },
        ]}
      />
      <ItemsTable
        cx={1470}
        cellW={380}
        top={330}
        head={progress(at(0), 0.2, 0.4)}
        rows={[progress(at(1), 0.2, 0.4), 0, 0]}
        bedrock={[progress(at(2), 1.8, 0.4), 0, 0]}
      />
      <g opacity={frame}>
        <rect
          x={1473}
          y={404}
          width={404}
          height={116}
          rx={18}
          fill="none"
          stroke={colors.accent}
          strokeWidth={5}
        />
      </g>
    </Stage>
  );
}
