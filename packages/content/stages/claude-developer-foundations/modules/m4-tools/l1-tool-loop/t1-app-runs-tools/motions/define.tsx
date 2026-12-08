// 文と動きの対応 (左にコード、右に図)
// 0 「調べる機能は、リクエストの tools に書いて伝えます。」1 行目と最後の行を明るくする。アプリから、点線の空の札へ矢印。
// (用語「ツール」の文は共通処理が重ねて出す。以降の番号は beats の添字)
// 1 「name は、ツールの名前です。」2 行目を明るくし name の値に青の下線。札に name の行。
// 2 「description は、何をするかの説明です。」3 行目。札に説明の行。
// 3 「input_schema は、受け取る入力の形です。」4〜7 行目。札に入力の枠。
// 4 「ここでは、注文番号の order_id を、文字列で受け取ります。」6 行目に order_id のピンクの下線。札の order_id の行。
// 5 「Claude は、この定義を見て、使うかどうかを決めます。」全行。札から Claude の席へ矢印。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, ClaudeDesk, colors, Laptop, Slip } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "tools: [{",
  '  name: "get_order_status",',
  '  description: "注文の状況を調べる",',
  "  input_schema: {",
  '    type: "object",',
  '    properties: { order_id: { type: "string" } },',
  "  },",
  "}],",
];

export default function Define({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 2.0, 3.0, 2.8, 3.6, 3.6]);
  const time = useSeconds();
  const rows = [
    { text: "get_order_status", color: colors.app, opacity: progress(at(1), 0.2, 0.4) },
    { text: "注文の状況を調べる", opacity: progress(at(2), 0.2, 0.4) },
    { text: "order_id", color: colors.accent, opacity: progress(at(4), 0.2, 0.4) },
  ];
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={300}
        width={976}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 7] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [3, 4, 5, 6] },
          { at: beats[4].start, lines: [5] },
          { at: beats[5].start, lines: [0, 1, 2, 3, 4, 5, 6, 7] },
        ]}
        underlines={[
          { line: 1, text: '"get_order_status"', color: colors.app, from: beats[1].start },
          { line: 5, text: "order_id", color: colors.accent, from: beats[4].start },
        ]}
      />
      <Slip
        x={1450}
        y={250}
        width={560}
        title="ツールの定義"
        rows={rows}
        border={colors.app}
        dashed={at(1) < 0.1 && at(0) < 5}
        amount={progress(at(0), 1.2, 0.4)}
      />
      <Laptop x={1230} y={820} s={0.8} amount={progress(at(0), 0, 0.4)} />
      <Arrow
        from={{ x: 1290, y: 650 }}
        to={{ x: 1360, y: 500 }}
        color={colors.ink}
        draw={progress(at(0), 1.8, 0.5)}
      />
      <Appear x={1640} y={820} amount={progress(at(5), 0, 0.4)}>
        <g transform="scale(0.5)">
          <ClaudeDesk time={time} reading={progress(at(5), 1.2, 0.5)} />
        </g>
      </Appear>
      <Arrow
        from={{ x: 1600, y: 440 }}
        to={{ x: 1640, y: 520 }}
        color={colors.claude}
        draw={progress(at(5), 0.6, 0.5)}
      />
    </Stage>
  );
}
