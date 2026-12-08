// 文と動きの対応 (左にコード、右に図。図は場面 2 の終わりの状態から始まる)
// 0 「setNotice では、現在の案内だけを更新します。」2 行目を明るくし、this.notice に紫の下線。紫のマスが "閉室中" に替わる。
// 1 「作成時の案内は、そのまま残っています。」青のマスをピンクの枠で囲む ("返却窓口" のまま)。
// 2 「restore では、保存した作成時の案内を読みます。」5 行目を明るくし、this.initialNotice に青の下線。
// 3 「読み出した値を、現在の案内に入れ直します。」5 行目の this.notice に紫の下線。青のマスから紫のマスへ矢印、紫のマスが "返却窓口" に戻る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,280,976,371]、1 行 45px)
// 0: 枠 [1040,300,820,320]、青の札 [1068,390,320,70]・マス [1420,380,300,90]、紫の札 [1068,500,320,70]・マス [1420,490,300,90] ("閉室中")。
// 1: 0 に 青のマスの枠 [1408,368,324,114]。
// 3: 青のマスの右から紫のマスの右へ矢印 [1724,425] → [1724,535] (x 1780 を回る)、紫のマスが "返却窓口"。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  Canvas,
  DisplayBox,
  NameTag,
  NoticeCell,
  pink,
  pop,
  useMotionTime,
  violet,
} from "./notice-parts";

export const lines = [
  "  setNotice(notice: string): void {",
  "    this.notice = notice;",
  "  }",
  "  restore(): void {",
  "    this.notice = this.initialNotice;",
  "  }",
  "}",
];

export default function NoticeUpdateRestore({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1.8, 1.5, 1.8, 2.0]);
  const toClosed = progress(0, 0.3, 0.8);
  const keep = progress(1, 0.2, 0.6);
  const keepOff = progress(2, 0, 0.4);
  const arrow = progress(3, 0.2, 0.7);
  const back = progress(3, 0.9, 1.4);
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
          { at: beats[0].start, lines: [1] },
          { at: beats[2].start, lines: [4] },
        ]}
        underlines={[
          { line: 1, text: "this.notice", color: violet, from: beats[0].start, to: beats[1].start },
          {
            line: 4,
            text: "this.initialNotice",
            color: blue,
            from: beats[2].start,
            to: beats[3].start,
          },
          { line: 4, text: "this.notice", color: violet, from: beats[3].start },
        ]}
      />
      <DisplayBox show={1} />
      <NameTag kind="initial" show={1} />
      <NameTag kind="current" show={1} />
      <NoticeCell kind="initial" show={1} values={[["返却窓口", 1]]} focus={keep * (1 - keepOff)} />
      <NoticeCell
        kind="current"
        show={1}
        values={[
          ["返却窓口", 1 - toClosed + back * toClosed],
          ["閉室中", toClosed * (1 - back)],
        ]}
      />
      <g style={pop(arrow, 1760, 480)}>
        <path
          d="M1724 425 H1780 V535 H1740"
          stroke={pink}
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <path
          d="M1756 515 L1732 535 L1756 555"
          stroke={pink}
          strokeWidth={7}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>
    </Canvas>
  );
}
