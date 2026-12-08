// 文と動きの対応 (左にコード、右に図)。how の図を引き継ぎ、contact の札 (y 170) と Required<Contact> の札 (y 440) を置く。
// 0 「呼ぶときは、氏名だけを渡します。」9 行目を明るくし、fullName の値に黒の下線。contact の fullName に「"山田"」が入り、
//   mail と phone は破線の枠のまま「渡さない」が出る。
// 1 「mail が空いているときは、「なし」で補います。」5 行目を明るくし、?? "なし" に青の下線。紫の札が出て、mail の枠に青い「"なし"」が入る。
// 2 「phone も、同じように補います。」6 行目を明るくし、?? "なし" に青の下線。phone の枠に青い「"なし"」が入る。
// 3 「氏名は、contact から写します。」7 行目を明るくし、...contact に黒の下線。fullName の枠に「"山田"」が入る。
// 4 「三つの項目が、すべてそろいました。」9 行目を明るくし、紫の札をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: contact の札 [1044,170,832,190]、「"山田"」 [1068,310,248,50]、破線の枠 [1336,230,248,110]・[1604,230,248,110]。
// 1: 0 に Required<Contact> の札 [1044,440,832,190]、mail の「"なし"」 [1336,570,248,50]。
// 2: 1 に phone の「"なし"」 [1604,570,248,50]。
// 3: 2 に fullName の「"山田"」 [1068,570,248,50]。
// 4: 囲み [1036,432,848,206]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  CardFrame,
  Mono,
  PlanCanvas,
  PlanCode,
  Slot,
  blue,
  ink,
  slotNames,
  slotX,
  useMotionTime,
  violet,
} from "./required-parts";

const Y_ARG = 170;
const Y_RET = 440;

export default function RequiredFill({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 1, 0.8, 0.8, 0.8]);
  const give = progress(0);
  const card = progress(1, 0, 0.3);
  const mail = progress(1, 0.3, 0.7);
  const phone = progress(2, 0, 0.4);
  const name = progress(3, 0, 0.4);
  const ring = progress(4);
  return (
    <PlanCanvas>
      <PlanCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [8] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [5] },
          { at: beats[3].start, lines: [6] },
          { at: beats[4].start, lines: [8] },
        ]}
        underlines={[
          {
            line: 8,
            text: '{ fullName: "山田" }',
            color: ink,
            from: beats[0].start,
            to: beats[1].start,
          },
          { line: 4, text: '?? "なし"', color: blue, from: beats[1].start, to: beats[2].start },
          { line: 5, text: '?? "なし"', color: blue, from: beats[2].start, to: beats[3].start },
          { line: 6, text: "...contact", color: ink, from: beats[3].start, to: beats[4].start },
        ]}
      />
      <CardFrame y={Y_ARG} color={ink} name="contact" tail=": Contact" />
      <g opacity={1 - give}>
        <Slot index={0} y={Y_ARG} name="fullName" dashed note="渡さない" />
      </g>
      <Slot index={1} y={Y_ARG} name="mail" dashed note="渡さない" />
      <Slot index={2} y={Y_ARG} name="phone" dashed note="渡さない" />
      <Slot index={0} y={Y_ARG} name="fullName" value={'"山田"'} opacity={give} />
      <CardFrame y={Y_RET} color={violet} name="Required<Contact>" opacity={card} glow={ring} />
      {slotNames.map((slot, index) => (
        <Slot key={slot} index={index} y={Y_RET} name={slot} opacity={card} />
      ))}
      <Mono x={slotX(1) + 20} y={Y_RET + 140} size={36} fill={blue} opacity={mail}>
        {'"なし"'}
      </Mono>
      <Mono x={slotX(2) + 20} y={Y_RET + 140} size={36} fill={blue} opacity={phone}>
        {'"なし"'}
      </Mono>
      <Mono x={slotX(0) + 20} y={Y_RET + 140} size={36} fill={ink} opacity={name}>
        {'"山田"'}
      </Mono>
    </PlanCanvas>
  );
}
