// 文と動きの対応 (左にコード、右に要約の札。コードは 4 行)
// 0 「ただし、要約は、要る条件を落とすことがあります。」要約の札の中に灰色の項目が 2 つ。青い条件の点線の枠は空で ✕。
// 1 「そこで、残してほしいことを、instructions に書きます。」3 行目を明るくする。
// 2 「この文は、API の標準の指示と置き換わります。」1〜4 行目を明るくする。
// 3 「要約に、最初の条件が入りました。」青の条件の札が点線の枠に入り、○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Blk, colors, Mark, progress, Stage, useBeats, useSeconds, Win } from "./lib/kit";

const LINES = [
  "compaction={",
  '    "type": "summarize",',
  '    "instructions":',
  '        "Preserve every condition agreed so far.",',
  "},",
];

export default function Keep({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const first = progress(at(0), 0, 0.5);
  const gap = progress(at(0), 0.4, 0.4) * (1 - progress(at(3), 0, 0.3));
  const lost = progress(at(0), 0.5, 0.4) * (1 - progress(at(1), 0, 0.3));
  const got = progress(at(3), 0, 0.5);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={300}
        width={976}
        time={time}
        fontSize={28}
        lit={[
          { at: beats[1].start, lines: [2, 3] },
          { at: beats[2].start, lines: [0, 1, 2, 3, 4] },
        ]}
        underlines={[
          {
            line: 2,
            text: "instructions",
            color: colors.violet,
            from: beats[1].start,
            to: beats[3].start,
          },
        ]}
      />
      <Win x={1100} y={150} w={700} h={620} title="要約" stroke={colors.violet}>
        <Blk x={1130} y={185} w={640} h={90} lines={["配送の件"]} amount={first} />
        <Blk x={1130} y={295} w={640} h={90} lines={["保証の件"]} amount={first} />
        <Blk
          x={1130}
          y={405}
          w={640}
          h={110}
          lines={["最初に決めた条件"]}
          fill={got > 0 ? colors.blue : "white"}
          ink={got > 0 ? "white" : colors.blue}
          stroke={colors.blue}
          dashed={got === 0}
          opacity={got > 0 ? got : gap}
        />
        <Mark kind="ng" x={1730} y={460} amount={lost} />
        <Mark kind="ok" x={1730} y={460} amount={got} />
      </Win>
    </Stage>
  );
}
