// 文と動きの対応 (左にコード 6 行、右に members の枠・fn の枠・合計の枠。totalby-call と同じ配置と色)
// 0 「会員の一覧にも、同じ totalBy を使います。」6 行目を明るくし、members に青の下線。members の枠に青い札「青木」「森」が出る。
// 1 「一覧の要素は Member なので、T は Member になります。」2 行目を明るくし、Member[] に青の下線。紫の札「T = Member」が出る。
// 2 「member の years を読んで、年数の合計は 8 です。」6 行目を明るくし、member.years に青の下線。
//   fn の枠に紫の「member: Member」から青の「member.years」。合計の枠に青の「3」「5」、ピンクの枠の「8」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: members の枠 [1056,150,820,190]、札 [1080,225,370,100]・[1480,225,370,100]。
// 1: 札 [1080,356,300,52]。
// 2: fn の枠 [1056,430,820,190]、入口 [1080,510,380,80]、札 [1540,510,300,80]。
//    合計の枠 [1056,670,820,170]、札 [1080,736,150,80]・[1290,736,150,80]、8 [1500,736,170,80]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  Canvas,
  Card,
  HArrow,
  Sign,
  Tile,
  useMotionTime,
  VArrow,
  violet,
} from "./callback-parts";

const lines = [
  "type Member = { name: string; years: number };",
  "const members: Member[] = [",
  '  { name: "青木", years: 3 },',
  '  { name: "森", years: 5 },',
  "];",
  "console.log(totalBy(members, (member) => member.years)); // => 8",
];

export default function MemberCall({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [2.4, 3.2, 5.0]);
  const list = progress(0, 0.3, 0.8);
  const chip = progress(1, 0.5, 1.0);
  const fnCard = progress(2, 0.2, 0.7);
  const link = progress(2, 0.3, 1.0);
  const entry = progress(2, 0.8, 1.3);
  const out = progress(2, 1.4, 2.0);
  const outTile = progress(2, 1.9, 2.4);
  const sums = progress(2, 2.6, 3.2);
  const total = progress(2, 3.4, 4.0);
  return (
    <Canvas>
      <CodePane
        lines={lines}
        x={24}
        y={300}
        width={1000}
        fontSize={24}
        time={time}
        lit={[
          { at: beats[0].start, lines: [5] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [5] },
        ]}
        underlines={[
          { line: 5, text: "members", color: blue, from: beats[0].start + 0.3, to: beats[1].start },
          {
            line: 1,
            text: "Member[]",
            color: blue,
            from: beats[1].start + 0.3,
            to: beats[2].start,
          },
          { line: 5, text: "member.years", color: blue, from: beats[2].start + 1.4 },
        ]}
      />
      <Card x={1056} y={150} width={820} height={190} title="members" opacity={list} />
      <Tile
        x={1080}
        y={225}
        width={370}
        height={100}
        label="青木"
        sub="years: 3"
        tone="blue"
        jp
        opacity={list}
      />
      <Tile
        x={1480}
        y={225}
        width={370}
        height={100}
        label="森"
        sub="years: 5"
        tone="blue"
        jp
        opacity={list}
      />
      <Tile
        x={1080}
        y={356}
        width={300}
        height={52}
        fontSize={30}
        label="T = Member"
        tone="violet"
        opacity={chip}
      />
      <Card x={1056} y={430} width={820} height={190} title="fn" opacity={fnCard} />
      <VArrow x={1206} y1={412} y2={500} draw={link} color={violet} />
      <Tile
        x={1080}
        y={510}
        width={380}
        label="member: Member"
        tone="violet"
        fontSize={32}
        opacity={entry}
      />
      <HArrow x1={1480} x2={1530} y={550} draw={out} color="#0E0E10" />
      <Tile
        x={1540}
        y={510}
        width={300}
        label="member.years"
        tone="blue"
        fontSize={30}
        opacity={outTile}
      />
      <Card x={1056} y={670} width={820} height={170} title="合計" opacity={sums} />
      <Tile x={1080} y={736} width={150} label="3" tone="blue" opacity={sums} />
      <Sign x={1260} y={776} label="+" opacity={sums} />
      <Tile x={1290} y={736} width={150} label="5" tone="blue" opacity={sums} />
      <Sign x={1470} y={776} label="=" opacity={total} />
      <Tile x={1500} y={736} width={170} label="8" tone="blue" opacity={total} frame={total} />
    </Canvas>
  );
}
