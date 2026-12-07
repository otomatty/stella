// 文と動きの対応 (左にコード、右に図)。文は 5 つ。
// 0 「ここでは、値は数値か文字列のどちらかです。」1・2 行目を明るくし、Value に黒の下線。上に札「項目の値」が出る。
// 1 「typeof で、数値かどうかを確かめます。」3 行目を明るくし、typeof にピンクの下線。ピンクの札 typeof が出て、青い道が青い札「数値」へ伸びる。
// 2 「数値の道では、引き算で比べます。」4 行目を明るくし、a - b に青の下線。青い札に「a - b」と、例の「36 − 48」が出る。
// 3 「文字列かどうかも、typeof で確かめます。」6 行目を明るくし、typeof にピンクの下線。紫の道が紫の札「文字列」へ伸びる。
// 4 「文字列の道では、localeCompare で比べます。」7 行目を明るくし、localeCompare に紫の下線。紫の札に「a.localeCompare(b)」と、例の「Atlas, Birds」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードは [24,180,976,*])
// 0: 札「項目の値」 [1244,170,432,110]。
// 1: typeof [1340,328,240,64]、青い道 [1244,392,216,108]、青い札 [1044,500,400,210]。
// 2: 青い札の「a - b」 [1068,590,370,70]、例 [1044,760,400,90]。
// 3: 紫の道 [1460,392,220,108]、紫の札 [1484,500,392,210]。
// 4: 紫の札の「a.localeCompare(b)」 [1496,590,368,70]、例 [1484,760,392,90]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Canvas,
  Jp,
  Mono,
  Tile,
  blue,
  ink,
  mute,
  pink,
  useMotionTime,
  violet,
  white,
} from "./locale-parts";

const lines = [
  "type Value = string | number;",
  "function compare(a: Value, b: Value): number {",
  '  if (typeof a === "number" && typeof b === "number") {',
  "    return a - b;",
  "  }",
  '  if (typeof a === "string" && typeof b === "string") {',
  "    return a.localeCompare(b);",
  "  }",
  "  return 0;",
  "}",
];

export default function TwoRoads({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.6, 0.8, 0.8, 0.8, 0.8]);
  const top = progress(0);
  const check = progress(1, 0, 0.3);
  const blueRoad = progress(1, 0.2, 0.7);
  const numberBody = progress(2);
  const violetRoad = progress(3, 0, 0.5);
  const stringBody = progress(4);
  return (
    <Canvas>
      <CodePane
        x={24}
        y={180}
        width={976}
        fontSize={26}
        lines={lines}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [5] },
          { at: beats[4].start, lines: [6] },
        ]}
        underlines={[
          { line: 0, text: "Value", color: ink, from: beats[0].start, to: beats[1].start },
          { line: 2, text: "typeof a", color: pink, from: beats[1].start, to: beats[2].start },
          { line: 3, text: "a - b", color: blue, from: beats[2].start, to: beats[3].start },
          { line: 5, text: "typeof a", color: pink, from: beats[3].start, to: beats[4].start },
          { line: 6, text: "localeCompare", color: violet, from: beats[4].start },
        ]}
      />
      <Tile x={1244} y={170} width={432} height={110} color={ink} opacity={top}>
        <Jp x={1460} y={208} size={34} anchor="middle">
          項目の値
        </Jp>
        <Jp x={1460} y={248} size={28} fill={mute} anchor="middle">
          数値か文字列
        </Jp>
      </Tile>
      <g opacity={check}>
        <rect x={1340} y={328} width={240} height={64} rx={32} fill={ink} />
        <Mono x={1460} y={360} size={30} fill={white} anchor="middle">
          typeof
        </Mono>
        <line x1={1460} y1={280} x2={1460} y2={328} stroke={ink} strokeWidth={6} />
      </g>
      <path
        d="M1400,392 Q1244,420 1244,500"
        fill="none"
        stroke={blue}
        strokeWidth={8}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - blueRoad}
      />
      <path
        d="M1520,392 Q1680,420 1680,500"
        fill="none"
        stroke={violet}
        strokeWidth={8}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - violetRoad}
      />
      <Tile
        x={1044}
        y={500}
        width={400}
        height={210}
        color={blue}
        opacity={blueRoad}
        dashed={numberBody === 0}
      >
        <Jp x={1244} y={540} size={36} fill={blue} anchor="middle">
          数値
        </Jp>
        <Mono x={1244} y={625} size={46} fill={blue} anchor="middle" opacity={numberBody}>
          a - b
        </Mono>
      </Tile>
      <Tile
        x={1484}
        y={500}
        width={392}
        height={210}
        color={violet}
        opacity={violetRoad}
        dashed={stringBody === 0}
      >
        <Jp x={1680} y={540} size={36} fill={violet} anchor="middle">
          文字列
        </Jp>
        <Mono x={1680} y={625} size={30} fill={violet} anchor="middle" opacity={stringBody}>
          a.localeCompare(b)
        </Mono>
      </Tile>
      <g opacity={numberBody}>
        <rect x={1044} y={760} width={400} height={90} rx={18} fill={blue} />
        <Mono x={1244} y={805} size={40} fill={white} anchor="middle">
          36 − 48
        </Mono>
      </g>
      <g opacity={stringBody}>
        <rect x={1484} y={760} width={392} height={90} rx={18} fill={violet} />
        <Mono x={1680} y={805} size={36} fill={white} anchor="middle">
          Atlas, Birds
        </Mono>
      </g>
    </Canvas>
  );
}
