// 文と動きの対応 (左にコード、右に図)。間違うコードの場面。
// 0 「戻す項目の名前は、変数 key で受け取ります。」4 行目 (for) を明るくし、key に紫の下線。紫の札 result[key] (三つの枠) が出る。
// 1 「標準の設定から、同じ項目の値を書き戻します。」5 行目を明るくし、result[key] に紫、STANDARD_PLAN[key] に青の下線。
//   青の札 STANDARD_PLAN[key] (1・false・1) と、青から紫へ向かう矢印が出る。
// 2 「ところが、この代入はコンパイルエラーになります。」5 行目の右端と矢印の上にピンクの ×。
// 3 「key しだいで、書き込む先は三つの枠のどれにもなります。」紫の札をピンクの枠で囲む。
// 4 「数でも真偽値でもある値は作れないので、書き込める型は never です。」下にピンクの札「書き込める型」と never が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,368]、1 行 39px)
// 0: result[key] の札 [1044,170,832,190]。
// 1: 0 に STANDARD_PLAN[key] の札 [1044,400,832,190]、矢印 [1448,362,24,38]。
// 2: 1 に × [1434,354,52,52]、コード右端の × [912,309,52,52]。
// 3: 囲み [1036,162,848,206]。
// 4: 3 に書き込める型の札 [1044,630,832,190]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arrow,
  CardFrame,
  Cross,
  Mono,
  PlanCanvas,
  PlanCode,
  Slot,
  blue,
  pink,
  slotNames,
  useMotionTime,
  violet,
} from "./key-parts";

export const wrongLines = [
  "type Key = keyof SeatPlan;",
  "function resetKeys(plan: SeatPlan, keys: Key[]): SeatPlan {",
  "  const result = { ...plan };",
  "  for (const key of keys) {",
  "    result[key] = STANDARD_PLAN[key];",
  "  }",
  "  return result;",
  "}",
];
const types = ["number", "boolean", "number"] as const;
const standard = ["1", "false", "1"] as const;

export default function KeyWrong({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 1.0, 0.8, 1.0, 1.2]);
  const target = progress(0);
  const source = progress(1);
  const arrow = progress(1, 0.3, 0.7);
  const cross = progress(2);
  const ring = progress(3);
  const never = progress(4);
  return (
    <PlanCanvas>
      <PlanCode
        lines={wrongLines}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [4] },
        ]}
        underlines={[
          { line: 3, text: "key", color: violet, from: beats[0].start, to: beats[1].start },
          { line: 4, text: "result[key]", color: violet, from: beats[1].start },
          { line: 4, text: "STANDARD_PLAN[key]", color: blue, from: beats[1].start },
        ]}
      />
      <g opacity={cross}>
        <Cross x={938} y={180 + 28 + 39 * 4 + 20} progress={1} />
      </g>
      <CardFrame y={170} color={violet} name="result[key]" opacity={target} glow={ring} />
      {slotNames.map((name, index) => (
        <Slot key={name} index={index} y={170} name={name} value={types[index]} opacity={target} />
      ))}
      <CardFrame y={400} color={blue} name="STANDARD_PLAN[key]" opacity={source} />
      {slotNames.map((name, index) => (
        <Slot
          key={name}
          index={index}
          y={400}
          name={name}
          value={standard[index]}
          valueColor={blue}
          opacity={source}
        />
      ))}
      <Arrow x={1460} from={398} to={362} color={violet} progress={arrow} />
      <Cross x={1460} y={380} progress={cross} />
      <CardFrame y={630} color={pink} name="書き込める型" opacity={never} />
      <Mono x={1460} y={630 + 112} size={64} fill={pink} anchor="middle" opacity={never}>
        never
      </Mono>
    </PlanCanvas>
  );
}
