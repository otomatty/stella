// 文と動きの対応 (左にコード、右に図)
// 0 「引数を省略したので、既定値は「返却窓口」です。」4 行目を明るくし、"返却窓口" にピンクの下線。
//   図に display の枠、青の札 initialNotice と紫の札 notice (空のマス)、枠の上の「引数なし → 既定値 "返却窓口"」を出す。
// 1 「作成時の案内を initialNotice に保存します。」5 行目を明るくし、this.initialNotice に青の下線。青のマスに "返却窓口"。
// 2 「同じ値を、現在の案内の notice にも入れます。」6 行目を明るくし、this.notice に紫の下線。紫のマスに "返却窓口"。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,280,976,371]、1 行 45px)
// 0: 既定値の札 [1040,222,820,56]、枠 [1040,300,820,320]、青の札 [1068,390,320,70]、紫の札 [1068,500,320,70]、空のマス [1420,380,300,90]・[1420,490,300,90]。
// 1: 青のマスに "返却窓口"。
// 2: 紫のマスに "返却窓口"。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  Canvas,
  DisplayBox,
  grey,
  mono,
  NameTag,
  NoticeCell,
  pink,
  pop,
  useMotionTime,
  violet,
} from "./notice-parts";

export const lines = [
  "class DisplaySetting {",
  "  initialNotice: string;",
  "  notice: string;",
  '  constructor(notice = "返却窓口") {',
  "    this.initialNotice = notice;",
  "    this.notice = notice;",
  "  }",
];

export default function NoticeSaveInitial({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.8, 1.8, 1.8]);
  const open = progress(0, 0.2, 0.7);
  const initial = progress(1, 0.3, 0.8);
  const current = progress(2, 0.3, 0.8);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={280}
        width={976}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [5] },
        ]}
        underlines={[
          { line: 3, text: '"返却窓口"', color: pink, from: beats[0].start, to: beats[1].start },
          {
            line: 4,
            text: "this.initialNotice",
            color: blue,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 5, text: "this.notice", color: violet, from: beats[2].start },
        ]}
      />
      <g style={pop(open, 1450, 250)}>
        <rect
          x={1040}
          y={222}
          width={820}
          height={56}
          rx={14}
          fill="#F4F4F6"
          stroke={grey}
          strokeWidth={3}
        />
        <text
          x={1450}
          y={250}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={30}
          fontFamily={mono}
          style={{ fontVariantLigatures: "none" }}
          fill="#0E0E10"
        >
          {'引数なし → 既定値 "返却窓口"'}
        </text>
      </g>
      <DisplayBox show={open} />
      <NameTag kind="initial" show={open} />
      <NameTag kind="current" show={open} />
      <NoticeCell kind="initial" show={open} values={[["返却窓口", initial]]} />
      <NoticeCell kind="current" show={open} values={[["返却窓口", current]]} />
    </Canvas>
  );
}
