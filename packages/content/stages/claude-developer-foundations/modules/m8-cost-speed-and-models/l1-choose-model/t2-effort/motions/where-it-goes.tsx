// 文と動きの対応 (左にコード、右に図。1 文で動かすのは 1 か所)
// 0 「effort は、応答のすべての出力に効きます。」5 行目を明るくし effort に青の下線。右に 3 本の棒 (同じ長さ)。
// 1 「説明の本文が、短くなります。」本文の棒が縮む。
// 2 「ツールの呼び出しも、少なくなります。」ツールの呼び出しの棒が縮む。
// 3 「考えているときは、その過程も浅くなります。」考える過程の棒が縮む。
// 4 「そのぶん速く安くなり、質は少し下がることがあります。」下に 3 枚の札。
//
// 主な矩形 [x, y, 幅, 高さ]: コード [40,330,900,326]、棒 [1330,350,500,50] ほか 2 本 (y=490・630)、札 [1000,800,...]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, colors, Pill, progress, Stage, useBeats, useSeconds } from "./lib/kit";

const LINES = [
  "await client.messages.create({",
  '  model: "claude-opus-5-5",',
  "  max_tokens: 4096,",
  "  messages,",
  '  output_config: { effort: "low" },',
  "});",
];
const BARS = [
  { y: 400, name: "説明の本文" },
  { y: 540, name: "ツールの呼び出し" },
  { y: 680, name: "考える過程" },
];

export default function WhereItGoes({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3, 2, 2.4, 3.2, 4]);
  const shrink = [progress(at(1), 0.3, 0.8), progress(at(2), 0.3, 0.8), progress(at(3), 0.3, 0.8)];
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={330}
        width={900}
        time={time}
        fontSize={26}
        lit={[{ at: beats[0].start, lines: [4] }]}
        underlines={[{ line: 4, text: "effort", color: colors.speed, from: beats[0].start }]}
      />
      {BARS.map((bar, i) => (
        <Appear key={bar.name} x={0} y={bar.y} amount={progress(at(0), 0.3 + i * 0.3, 0.45)}>
          <text x={1000} y={13} fontSize={34} fontWeight={600} fill={colors.ink}>
            {bar.name}
          </text>
          <rect x={1360} y={-25} width={500} height={50} rx={10} fill={colors.pale} />
          <rect
            x={1360}
            y={-25}
            width={500 - 300 * shrink[i]}
            height={50}
            rx={10}
            fill={colors.speed}
          />
        </Appear>
      ))}
      <Pill
        x={1100}
        y={830}
        text="速く"
        font={34}
        fill={colors.speed}
        color="white"
        amount={progress(at(4), 0, 0.45)}
      />
      <Pill
        x={1280}
        y={830}
        text="安く"
        font={34}
        fill={colors.cost}
        color="white"
        amount={progress(at(4), 0.4, 0.45)}
      />
      <Pill
        x={1620}
        y={830}
        text="質は少し下がることも"
        font={32}
        fill={colors.power}
        color="white"
        amount={progress(at(4), 0.8, 0.45)}
      />
    </Stage>
  );
}
