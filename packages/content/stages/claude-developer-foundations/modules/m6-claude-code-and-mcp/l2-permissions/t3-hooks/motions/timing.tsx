// 文と動きの対応 (左に PreToolUse と PostToolUse の 2 行、右に呼び出しの時間の流れ 5 段)
// 0 「フックは、ツールを使う前と、使ったあとに置けます。」2 行と 5 段の流れが出る。
// 1 「PreToolUse は、実行の前に動くので、呼び出しを止められます。」1 行目を明るくし、2 段目をピンクの枠で囲む。
// 2 「PostToolUse は、実行が成功したあとに動きます。」2 行目を明るくし、5 段目を囲む。
// 3 「終了コード 2 の止め方は、権限のルールを見る前に効きます。」2 段目と 3 段目の間に赤の ✕。3 段目を囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Cross, Down, Focus } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const LINES = [
  '"PreToolUse": [{ "matcher": "Edit|Write" }],',
  '"PostToolUse": [{ "matcher": "Edit|Write" }]',
];
const BOXES = [
  { y: 260, text: "ツールの呼び出し", hook: false },
  { y: 410, text: "PreToolUse のフック", hook: true },
  { y: 560, text: "権限のルール", hook: false },
  { y: 710, text: "ツールの実行", hook: false },
  { y: 860, text: "PostToolUse のフック", hook: true },
];

export default function Timing({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3, 3.4, 3.8, 3.4]);
  const focus = [
    0,
    progress(at(1), 0.2, 0.3) * (1 - progress(at(2), 0, 0.3)),
    progress(at(3), 0.3, 0.3),
    0,
    progress(at(2), 0.2, 0.3) * (1 - progress(at(3), 0, 0.3)),
  ];
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={420}
        width={976}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [] },
        ]}
      />
      {BOXES.map((box, i) => {
        const shown = progress(at(0), 0.2 + i * 0.15, 0.4);
        return (
          <g key={box.text}>
            <Appear x={1475} y={box.y} amount={shown}>
              <rect
                x={-290}
                y={-45}
                width={580}
                height={90}
                rx={16}
                fill={box.hook ? colors.ink : "white"}
                stroke={box.hook ? colors.ink : colors.gray}
                strokeWidth={4}
              />
              <text
                y={11}
                textAnchor="middle"
                fontSize={32}
                fontWeight={600}
                fill={box.hook ? "white" : colors.ink}
              >
                {box.text}
              </text>
            </Appear>
            <Focus x={1185} y={box.y - 45} width={580} height={90} amount={focus[i]} radius={20} />
            {i < 4 ? <Down x={1475} y1={box.y + 52} y2={box.y + 98} draw={shown} /> : null}
          </g>
        );
      })}
      <Cross x={1475} y={485} size={20} amount={progress(at(3), 0.1, 0.3)} />
    </Stage>
  );
}
