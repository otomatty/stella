// 文と動きの対応 (左にコード、右に図)。
// 0 「Mio は記録にないので、読むと undefined が入ります。」4 行目を明るくし、loans["Mio"] に紫の下線。
//   青い札 loans (y 170) が Aki の 3 と破線の Mio (記録なし) で出る。紫の矢印のあと、紫の札 mio (y 400) に値 undefined。
// 1 「課題の設定では、mio の型は number または undefined です。」4 行目のまま。mio の札の「型」の枠に number | undefined。
// 2 「疑問符二つの右に 0 を書くと、undefined を 0 に替えます。」5 行目を明るくし、?? 0 にピンクの下線。
//   矢印のあと、札 mio ?? 0 (y 630) に値 0 が出る。
// 3 「Mio を、0 回として読めました。」5 行目のまま。y 630 の札がピンクで囲まれる。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,…])
// 0: loans の札 [1044,170,832,190]、矢印 [1644,362,24,34]、mio の札 [1044,400,832,190]、値の枠 [1068,460,384,110]。
// 1: 0 に型の枠 [1464,460,384,110]。
// 2: 矢印 [1644,592,24,34]、札 [1044,630,832,190]、値の枠 [1068,690,384,110] に 0。
// 3: 2 に囲み [1036,622,848,206]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Canvas,
  CardFrame,
  DownArrow,
  LoanCode,
  Slot,
  blue,
  ink,
  pink,
  useMotionTime,
  violet,
} from "./loan-parts";

const lines = [
  "const loans: Record<string, number> = {",
  "  Aki: 3,",
  "};",
  'const mio = loans["Mio"];',
  "console.log(mio ?? 0);",
];

export default function ReadMissing({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [1, 1.2, 1.4, 0.8]);
  const loans = progress(0, 0, 0.3);
  const arrow1 = progress(0, 0.2, 0.5);
  const mio = progress(0, 0.5, 0.9);
  const type = progress(1);
  const arrow2 = progress(2, 0.3, 0.6);
  const out = progress(2, 0.6, 1);
  const ring = progress(3);
  return (
    <Canvas>
      <LoanCode
        lines={lines}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[2].start, lines: [4] },
        ]}
        underlines={[
          {
            line: 3,
            text: 'loans["Mio"]',
            color: violet,
            from: beats[0].start,
            to: beats[2].start,
          },
          { line: 4, text: "?? 0", color: pink, from: beats[2].start },
        ]}
      />
      <CardFrame y={170} color={blue} name="loans" opacity={loans} />
      <Slot index={0} y={170} name="Aki" value="3" valueColor={blue} opacity={loans} />
      <Slot index={1} y={170} name="Mio" dashed note="記録なし" opacity={loans} />
      <DownArrow x={1656} y={362} color={violet} progress={arrow1} />
      <CardFrame y={400} color={violet} name="mio" opacity={mio} />
      <Slot index={0} y={400} name="値" value="undefined" valueColor={violet} opacity={mio} />
      <Slot
        index={1}
        y={400}
        name="型"
        value="number | undefined"
        valueSize={30}
        opacity={type * mio}
      />
      <DownArrow x={1656} y={592} color={violet} progress={arrow2} />
      <CardFrame y={630} color={ink} name="mio ?? 0" opacity={out} glow={ring} />
      <Slot index={0} y={630} name="値" value="0" valueColor={pink} opacity={out} />
      <Slot index={1} y={630} name="型" value="number" opacity={out} />
    </Canvas>
  );
}
