// 文と動きの対応 (左にコード、右に図)。コード [24,300,976,約 330]、1 行 45px。
// 0 「コードでは、貸出の決まりは Rules 型の RULES です。」1・2 行目を明るくし、図に札「RULES」(days 14・limit 5) を出す。
// 1 「写した board に、貼り紙として型の Readonly を付けます。」3 行目を明るくし、Readonly に紫の下線。
//   札の題が「board」に替わり、紫の貼り紙「Readonly」が札の上に出る。
// 2 「この貼り紙が働くのは、コンパイルのときだけです。」貼り紙をピンクの枠で囲む。
// 3 「Rules 型の loose から、days を 21 に書き換えます。」4・5 行目を明るくし、札の days が「14」から「21」(ピンク) に替わる。
// 4 「読み出すと 21 で、貼り紙は実行時には止めてくれませんでした。」6 行目を明るくし、days の枠をピンクで囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: 札 [1080,360,780,330]。
// 1: 貼り紙 [1080,250,320,80]。
// 2: 貼り紙の枠 [1070,240,340,100]。
// 3: days の枠 [1110,450,340,210]。値 [1134,490,200,100]。
// 4: days の枠 [1100,440,360,230]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Canvas,
  cardX,
  easeOut,
  Frame,
  Mono,
  readonlyLines,
  RulesCard,
  slotRects,
  useMotionTime,
  violet,
  white,
} from "./case-parts";

export default function ReadonlyOnly({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [3.2, 3.8, 3.2, 3.6, 4.4]);
  const card = easeOut(progress(0, 0.3, 0.8));
  const retitle = easeOut(progress(1, 0.2, 0.5));
  const notice = easeOut(progress(1, 0.4, 0.8));
  const noticeFrame = easeOut(progress(2, 0.1, 0.4));
  const rewrite = easeOut(progress(3, 0.5, 0.9));
  const daysFrame = easeOut(progress(4, 0.1, 0.4));
  const slot = slotRects[0];
  return (
    <Canvas>
      <CodePane
        lines={readonlyLines}
        x={24}
        y={300}
        width={976}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[3].start, lines: [3, 4] },
          { at: beats[4].start, lines: [5] },
        ]}
        underlines={[
          { line: 2, text: "Readonly", color: violet, from: beats[1].start },
          { line: 2, text: "board", color: "#0E0E10", from: beats[1].start, to: beats[2].start },
        ]}
      />
      <RulesCard
        title="RULES"
        titleOpacity={1 - retitle}
        titleAlt="board"
        titleAltOpacity={retitle}
        days="14"
        daysAlt="21"
        daysAltOpacity={rewrite}
        opacity={card}
      />
      <g opacity={notice}>
        <rect
          x={cardX}
          y={250}
          width={320}
          height={80}
          rx={14}
          fill={white}
          stroke={violet}
          strokeWidth={5}
        />
        <Mono x={cardX + 160} y={290} size={38} fill={violet} anchor="middle">
          Readonly
        </Mono>
      </g>
      <Frame
        x={cardX - 10}
        y={240}
        width={340}
        height={100}
        opacity={noticeFrame * (1 - rewrite)}
      />
      <Frame
        x={slot.x - 10}
        y={slot.y - 10}
        width={slot.width + 20}
        height={slot.height + 20}
        opacity={daysFrame}
      />
    </Canvas>
  );
}
