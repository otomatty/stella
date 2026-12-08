// 文と動きの対応 (左にコード、右に図)
// 0 「今度は、作っておいた desk を左右で使います。」4 行目を明るくする。図に、カード 1 枚 (濃い灰の枠、下に desk)、
//   「左」(青の枠)・「右」(紫の枠) の小さな札、各札から同じカードへの矢印 (左は青、右は紫)。
// 1 「左右が同じ窓口なので、比較の結果は true です。」4 行目の === にピンクの下線。カードをピンクの枠で強調し、結果の札 true。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,360,976,236]、1 行 45px)
// 0: カード [1310,380,300,200]、ラベル desk (中心 [1460,640])、札「左」 [1070,415,110,70]・「右」 [1740,415,110,70]、
//    青の矢印 [1190,450]→[1298,468]、紫の矢印 [1730,450]→[1622,468]。
// 1: 0 に、カードの枠 [1296,366,328,228]、結果の札 [1310,710,300,90]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  CompareCanvas,
  DeskCard,
  MiniTag,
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
  "desk === desk;",
];

export default function DesksCompareSame({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [2.0, 1.8]);
  return (
    <CompareCanvas>
      <CodePane
        lines={lines}
        x={24}
        y={360}
        width={976}
        fontSize={30}
        time={time}
        lit={[{ at: beats[0].start, lines: [3] }]}
        underlines={[{ line: 3, text: "===", color: pink, from: beats[1].start }]}
      />
      <DeskCard
        x={1310}
        y={380}
        color={ink}
        p={progress(0, 0.2, 0.7)}
        frame={progress(1, 0.2, 0.7)}
      />
      <g style={popGroup(progress(0, 0.2, 0.7), 1460, 640)}>
        <text
          x={1460}
          y={640}
          fontSize={40}
          fontFamily="JetBrains Mono"
          fontWeight={700}
          fill={ink}
          textAnchor="middle"
          dominantBaseline="central"
          style={{ fontVariantLigatures: "none" }}
        >
          desk
        </text>
      </g>
      <MiniTag x={1070} y={415} w={110} h={70} color={blue} text="左" p={progress(0, 0.7, 1.1)} />
      <MiniTag x={1740} y={415} w={110} h={70} color={violet} text="右" p={progress(0, 0.7, 1.1)} />
      <Arrow from={[1190, 450]} to={[1298, 468]} color={blue} p={progress(0, 1.1, 1.6)} />
      <Arrow from={[1730, 450]} to={[1622, 468]} color={violet} p={progress(0, 1.1, 1.6)} />
      <ResultTag x={1310} y={710} text="true" p={progress(1, 0.8, 1.3)} />
    </CompareCanvas>
  );
}
