// 文と動きの対応 (左にコード、右に出力形式の 3 つの値)
// (term の文 「結果の形は、出力形式のオプションで選びます。」は部品の beats に入らない)
// 0 「既定の text は、人が読むテキストです。」灰色の text の札と説明。
// 1 「json は、結果と実行の情報をまとめた JSON です。」青の json の札と説明。2 行目に青い下線。
// 2 「stream-json は、進行中に 1 行ずつ JSON が届きます。」紫の stream-json の札と説明。
// 3 「集計のスクリプトには、完了後にまとめて受け取れる json を選びます。」json の行をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useTime } from "./lib/shared";

export const lines = ['claude -p "在庫レポートを要約してください" \\', "  --output-format json"];

const rows = [
  { y: 330, text: "text", color: "#8A8A96", desc: "人が読むテキスト" },
  { y: 480, text: "json", color: colors.blue, desc: "結果をまとめた JSON" },
  { y: 630, text: "stream-json", color: colors.violet, desc: "1 行ずつ届く JSON" },
];

export default function Json({ beats }: MotionProps) {
  const at = useBeats(beats);
  const time = useTime();
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={380}
        width={976}
        fontSize={36}
        time={time}
        underlines={[
          { line: 1, text: "--output-format", color: colors.accent, from: 0 },
          { line: 1, text: "json", color: colors.blue, from: beats[1].start },
        ]}
      />
      {rows.map((row, i) => (
        <g key={row.text}>
          <Chip
            left
            x={1090}
            y={row.y}
            text={row.text}
            mono
            color={row.color}
            font={38}
            amount={progress(at(i), 0, 0.4)}
          />
          <Appear x={1420} y={row.y + 13} amount={progress(at(i), 0.2, 0.4)}>
            <text fontSize={34} fill={colors.ink}>
              {row.desc}
            </text>
          </Appear>
        </g>
      ))}
      <rect
        x={1066}
        y={425}
        width={810}
        height={110}
        rx={22}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={progress(at(3), 0, 0.3)}
      />
    </Stage>
  );
}
