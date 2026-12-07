// 文と動きの対応 (左にコード、右に図)
// 0 「比較の左側で、窓口を一つ作ります。」3 行目を明るくし、1 つ目の new ReturnDesk() に青の下線。図に青のカード (窓口 1)。
// 1 「右側でも new を使って、別の窓口を作ります。」2 つ目の new ReturnDesk() に紫の下線。図に紫のカード (窓口 2)。
// 2 「左右は別々の窓口なので、比較の結果は false です。」=== にピンクの下線。カードの間に ===、下に結果の札 false。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,380,976,191]、1 行 45px)
// 0: 青のカード [1090,330,300,200]、ラベル「窓口 1」 (中心 [1240,576])。
// 1: 0 に紫のカード [1530,330,300,200]、ラベル「窓口 2」 (中心 [1680,576])。
// 2: 1 に === [1400,400,120,60]、結果の札 [1310,640,300,90]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CompareCanvas,
  DeskCard,
  ResultTag,
  blue,
  ink,
  pink,
  popGroup,
  useMotionTime,
  violet,
} from "./desks-compare-parts";

export const lines = [
  "class ReturnDesk {}",
  "const desk = new ReturnDesk();",
  "new ReturnDesk() === new ReturnDesk();",
];

export default function DesksCompareNew({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.2, 1.4, 1.6]);
  const equals = progress(2, 0.2, 0.6);
  return (
    <CompareCanvas>
      <CodePane
        lines={lines}
        x={24}
        y={380}
        width={976}
        fontSize={30}
        time={time}
        lit={[{ at: -0.3, lines: [2] }]}
        underlines={[
          {
            line: 2,
            text: "new ReturnDesk()",
            color: blue,
            from: beats[0].start,
            to: beats[1].start,
          },
          {
            line: 2,
            text: "new ReturnDesk()",
            nth: 2,
            color: violet,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 2, text: "===", color: pink, from: beats[2].start },
        ]}
      />
      <DeskCard x={1090} y={330} color={blue} p={progress(0, 0.2, 0.7)} label="窓口 1" />
      <DeskCard x={1530} y={330} color={violet} p={progress(1, 0.2, 0.7)} label="窓口 2" />
      <g style={popGroup(equals, 1460, 430)}>
        <text
          x={1460}
          y={432}
          fontSize={56}
          fontFamily="JetBrains Mono"
          fontWeight={700}
          fill={ink}
          textAnchor="middle"
          dominantBaseline="central"
          style={{ fontVariantLigatures: "none" }}
        >
          ===
        </text>
      </g>
      <ResultTag x={1310} y={660} text="false" p={progress(2, 0.8, 1.3)} />
    </CompareCanvas>
  );
}
