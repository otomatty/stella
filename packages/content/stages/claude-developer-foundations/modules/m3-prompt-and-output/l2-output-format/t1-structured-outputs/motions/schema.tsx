// 文と動きの対応 (左にコード、右に受け取る JSON の形)
// 0 「まず、受け取りたい形を書きます。」1 行目を明るくし、右に点線の枠だけを出す。
// (用語「JSON スキーマ」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 1 「properties に、項目の名前と型を並べます。」3〜5 行目を明るくし、order_id と topic の行を青で出す。
// 2 「注文番号と用件は、どちらも文字列です。」型の列 (string) をピンクで囲む。
// 3 「required には、必ず返す項目を書きます。」7 行目を明るくし、両方の行に紫の「必須」。
// 4 「オブジェクトには、additionalProperties に false を書きます。」8 行目を明るくし、枠が点線から実線に変わる。
// 5 「こうすると、書いていない項目は返りません。」枠の外から別の行が入ろうとして、赤の✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Chip, Mark, T, colors, progress, Stage, useBeats, useTime } from "./lib/kit";

const lines = [
  "const schema = {",
  '  type: "object",',
  "  properties: {",
  '    order_id: { type: "string" },',
  '    topic: { type: "string" },',
  "  },",
  '  required: ["order_id", "topic"],',
  "  additionalProperties: false,",
  "};",
];
const X = 1490;
const rows = [
  { y: 440, name: "order_id" },
  { y: 560, name: "topic" },
];

export default function Schema({ beats }: MotionProps) {
  const at = useBeats(beats, 3);
  const time = useTime();
  const solid = progress(at(4), 0.2, 0.4);
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={290}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [2, 3, 4, 5] },
          { at: beats[2].start, lines: [3, 4] },
          { at: beats[3].start, lines: [6] },
          { at: beats[4].start, lines: [7] },
          { at: beats[5].start, lines: [7] },
        ]}
        underlines={[
          { line: 2, text: "properties", color: colors.user, from: beats[1].start },
          { line: 6, text: "required", color: colors.assistant, from: beats[3].start },
          { line: 7, text: "additionalProperties", color: colors.accent, from: beats[4].start },
        ]}
      />
      <Appear x={X} y={500} amount={progress(at(0), 0.2, 0.5)}>
        <T y={-250} size={30} anchor="middle">
          受け取りたい形
        </T>
        <rect
          x={-340}
          y={-210}
          width={680}
          height={480}
          rx={22}
          fill="none"
          stroke={solid > 0.5 ? colors.ink : colors.gray}
          strokeWidth={6}
          strokeDasharray={solid > 0.5 ? undefined : "12 10"}
        />
      </Appear>
      {rows.map((r, i) => (
        <g key={r.name}>
          <Appear x={X} y={r.y} amount={progress(at(1), 0.3 + i * 0.5, 0.4)}>
            <rect
              x={-300}
              y={-42}
              width={600}
              height={84}
              rx={14}
              fill={colors.gray}
              opacity={0.5}
            />
            <T x={-270} size={32} weight={600} fill={colors.user} mono>
              {r.name}
            </T>
            <T x={140} size={30} mono opacity={0.9}>
              string
            </T>
          </Appear>
          <Chip
            x={X + 60}
            y={r.y}
            text="必須"
            color={colors.assistant}
            solid
            font={24}
            amount={progress(at(3), 0.3 + i * 0.4, 0.4)}
          />
        </g>
      ))}
      <rect
        x={X + 128}
        y={400}
        width={150}
        height={200}
        rx={16}
        fill="none"
        stroke={colors.accent}
        strokeWidth={4}
        opacity={progress(at(2), 0, 0.4) * (1 - progress(at(3), 0, 0.3))}
      />
      <Appear
        x={X}
        y={690}
        amount={progress(at(5), 0, 0.4)}
        opacity={1 - progress(at(5), 1.6, 0.4) * 0.5}
      >
        <rect
          x={-300}
          y={-34}
          width={600}
          height={68}
          rx={14}
          fill="white"
          stroke={colors.gray}
          strokeWidth={4}
          strokeDasharray="8 8"
        />
        <T x={-270} size={28} mono fill="#8A8A93">
          note
        </T>
      </Appear>
      <Mark x={X + 250} y={690} kind="ng" amount={progress(at(5), 0.5, 0.4)} />
    </Stage>
  );
}
