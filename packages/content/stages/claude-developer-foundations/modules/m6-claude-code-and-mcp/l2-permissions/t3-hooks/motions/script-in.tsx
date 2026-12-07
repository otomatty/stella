// 文と動きの対応 (左にフックのスクリプト、右に入力と取り出した値)
// 0 「呼び出しの内容は、JSON でスクリプトに届きます。」右上に入力の枠 (file_path が .env)。
// 1 「スクリプトは、書き換える先のファイルを取り出します。」1 行目を明るくし、入力の枠から矢印で FILE の札が出る。
// 2 「そのファイルが .env かどうかを、調べます。」2 行目を明るくし、FILE の札をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { SCRIPT, SCRIPT_CAPTION } from "./lib/code";
import { colors, Down, MONO, Panel, Tag } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

export default function ScriptIn({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.6, 3, 2.6]);
  return (
    <Stage>
      <text x={40} y={318} fontSize={28} fill={colors.ink} fontFamily={MONO}>
        {SCRIPT_CAPTION}
      </text>
      <CodePane
        lines={SCRIPT}
        x={40}
        y={340}
        width={976}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[0].start, lines: [] },
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
        ]}
        underlines={[
          {
            line: 0,
            text: ".tool_input.file_path",
            color: "#F4F4F6",
            from: beats[1].start,
            to: beats[2].start,
          },
        ]}
      />
      <Panel
        x={1090}
        y={250}
        w={770}
        h={270}
        title="Claude Code から届く入力"
        amount={progress(at(0), 0, 0.5)}
      >
        <text x={1130} y={370} fontFamily={MONO} fontSize={30} fill={colors.ink}>
          "tool_input": {"{"}
        </text>
        <text x={1170} y={430} fontFamily={MONO} fontSize={30} fontWeight={600} fill={colors.ink}>
          "file_path": ".env"
        </text>
        <text x={1130} y={490} fontFamily={MONO} fontSize={30} fill={colors.ink}>
          {"}"}
        </text>
      </Panel>
      <Down x={1475} y1={535} y2={640} draw={progress(at(1), 0.1, 0.4)} />
      <Tag
        text='FILE = ".env"'
        mono
        font={34}
        x={1475}
        y={700}
        amount={progress(at(1), 0.4, 0.4)}
        focus={progress(at(2), 0.2, 0.3)}
      />
    </Stage>
  );
}
