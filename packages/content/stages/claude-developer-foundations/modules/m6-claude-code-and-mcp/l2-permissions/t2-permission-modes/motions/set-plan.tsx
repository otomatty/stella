// 文と動きの対応 (左に設定ファイル、右に plan モードでの 3 つの操作)
// 0 「モードは、設定ファイルの defaultMode に書きます。」設定の 3 行目を明るくし defaultMode に下線。
// 1 「plan にすると、Claude は調べて、計画を出します。」plan に下線。右に「ファイルを読む」「計画を出す」の行 (青の「確認なし」)。
// 2 「ソースの編集は、計画を承認するまで止まります。」「ソースを編集する」の行が出て、赤の「止まる」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Panel, Tag } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const LINES = ["{", '  "permissions": {', '    "defaultMode": "plan"', "  }", "}"];
const ROWS = [
  { label: "ファイルを読む", y: 420 },
  { label: "計画を出す", y: 570 },
  { label: "ソースを編集する", y: 720 },
];

export default function SetPlan({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.6, 3, 3]);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        fontSize={34}
        x={40}
        y={400}
        width={976}
        time={time}
        lit={[{ at: beats[0].start, lines: [2] }]}
        underlines={[
          {
            line: 2,
            text: "defaultMode",
            color: "#F4F4F6",
            from: beats[0].start,
            to: beats[1].start,
          },
          { line: 2, text: "plan", color: "#F4F4F6", from: beats[1].start },
        ]}
      />
      <Panel
        x={1090}
        y={280}
        w={770}
        h={560}
        title="plan モードの Claude"
        amount={progress(at(0), 0.2, 0.5)}
      >
        {ROWS.map((row, i) => (
          <g key={row.label}>
            <text
              x={1130}
              y={row.y + 10}
              fontSize={30}
              fill={colors.ink}
              opacity={progress(at(i === 2 ? 2 : 1), 0, 0.4)}
            >
              {row.label}
            </text>
            <Tag
              text={i === 2 ? "止まる" : "確認なし"}
              fill={i === 2 ? colors.deny : colors.allow}
              color="white"
              stroke={i === 2 ? colors.deny : colors.allow}
              x={1700}
              y={row.y}
              font={28}
              pad={26}
              amount={progress(at(i === 2 ? 2 : 1), 0.2, 0.4)}
            />
          </g>
        ))}
      </Panel>
    </Stage>
  );
}
