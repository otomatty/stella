// 文と動きの対応 (左にコード 5 行、右にリポジトリの枠と、その中のファイルとコミット)
// 0 「コードでは、指示と設定を、リポジトリのファイルに置きます。」リポジトリの枠と、指示・設定の札が出る。コードの全行を明るくする。
// 1 「設定には、使うモデルの ID を書きます。」1・2 行目を明るくし、claude-opus-5-5 に紫の下線。設定の札をピンクの枠で囲む。
// 2 「指示は、別のファイルに書きます。」3 行目を明るくし、指示の札をピンクの枠で囲む。
// 3 「指示を変えたら、変更前と後を、コミットで残します。」先週のコミットから今週のコミットへ矢印が出る。
// 4 「何を変えたかは、差分として読めます。」4・5 行目を明るくし、今週のコミットをピンクの枠で囲む。
// 5 (term) 「この管理を、バージョン管理と呼びます。」部品の beats には入らない。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card, colors, Pill } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";

const LINES = [
  "// settings.json",
  '{ "model": "claude-opus-5-5" }',
  "// support-prompt.md",
  "- 回答は、ていねいに答える。",
  "+ 回答は、短く答える。",
];
const FRAME = { x: 1060, y: 250, w: 780, h: 480 };

export default function Repo({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const frame = progress(at(0), 0, 0.5);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={330}
        width={976}
        fontSize={36}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2, 3, 4] },
          { at: beats[1].start, lines: [0, 1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [2, 3, 4] },
          { at: beats[4].start, lines: [3, 4] },
        ]}
        underlines={[
          {
            line: 1,
            text: "claude-opus-5-5",
            color: colors.model,
            from: beats[1].start,
            to: beats[2].start,
          },
        ]}
      />
      <Appear amount={frame}>
        <rect
          x={FRAME.x}
          y={FRAME.y}
          width={FRAME.w}
          height={FRAME.h}
          rx={24}
          fill="none"
          stroke={colors.gray}
          strokeWidth={6}
        />
        <text
          x={FRAME.x + FRAME.w / 2}
          y={FRAME.y + 60}
          textAnchor="middle"
          fontSize={34}
          fontWeight={600}
          fill={colors.ink}
        >
          注文サポートのリポジトリ
        </text>
      </Appear>
      <Pill
        x={FRAME.x + 60}
        y={FRAME.y + 120}
        w={300}
        text="指示のファイル"
        fill={colors.prompt}
        font={30}
        amount={progress(at(0), 0.3, 0.45)}
        focus={progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.3))}
      />
      <Pill
        x={FRAME.x + FRAME.w - 360}
        y={FRAME.y + 120}
        w={300}
        text="設定のファイル"
        fill={colors.model}
        font={30}
        amount={progress(at(0), 0.5, 0.45)}
        focus={progress(at(1), 0, 0.3) * (1 - progress(at(2), 0, 0.3))}
      />
      <Card
        x={FRAME.x + 60}
        y={FRAME.y + 290}
        w={280}
        h={110}
        lines={["先週のコミット"]}
        font={30}
        fill="#DCE7FD"
        amount={progress(at(3), 0, 0.45)}
      />
      <Card
        x={FRAME.x + FRAME.w - 340}
        y={FRAME.y + 290}
        w={280}
        h={110}
        lines={["今週のコミット"]}
        font={30}
        fill="#DCE7FD"
        amount={progress(at(3), 0.4, 0.45)}
        focus={progress(at(4), 0, 0.3)}
      />
      <g opacity={progress(at(3), 0.3, 0.4)}>
        <path
          d={`M ${FRAME.x + 360} ${FRAME.y + 345} H ${FRAME.x + FRAME.w - 372}`}
          stroke={colors.ink}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <path
          d={`M ${FRAME.x + FRAME.w - 390} ${FRAME.y + 331} L ${FRAME.x + FRAME.w - 372} ${FRAME.y + 345} L ${FRAME.x + FRAME.w - 390} ${FRAME.y + 359}`}
          fill="none"
          stroke={colors.ink}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </Stage>
  );
}
