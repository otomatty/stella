// 文と動きの対応 (左にコード、右に図)
// 0 「足すキーに当たる mergeHours が、add を受け取ります。」8 行目を明るくし、add に紫の下線。枠と紫の札 mergeHours・値 add が出る。
// 1 「電卓の表示に当たる totalHours に、0 が入ります。」2 行目を明るくし、totalHours に青の下線。青の札 totalHours・値 0 が出る。
// 2 「初日の開館時間は 3 時間です。」3 行目を明るくし、hours にピンクの下線。灰の札 hours・値 3 が出る。
// 3 「最初の呼び出しには、0 と 3 を渡します。」4 行目を明るくし、mergeHours(totalHours, hours) に紫の下線。呼び出しの欄に add(0, 3) が出る。
// 4 「戻り値の 3 を合計に入れ直します。」4 行目のまま、totalHours = に青の下線。戻り値 3 が出て、totalHours の値が 0 → 3。
// 5 「次の日の開館時間は 4 時間です。」3 行目を明るくする。hours の値が 3 → 4。呼び出しの欄は空に戻る。
// 6 「更新した合計を次の回に渡します。」4 行目を明るくし、mergeHours(totalHours, hours) に紫の下線。呼び出しの欄に add(3, 4)。
// 7 「次の戻り値の 7 が新しい合計です。」4 行目のまま、totalHours = に青の下線。戻り値 7 が出て、totalHours の値が 3 → 7。値の箱をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,272,976,416]、1 行 45px)
// 0: 枠 [1040,80,840,520]、mergeHours の札 [1070,170,270,90]・値 add [1360,170,490,90]。
// 1: totalHours の札 [1070,290,270,120]・値 0 [1360,290,490,120]。
// 2: hours の札 [1070,440,270,90]・値 3 [1360,440,490,90]。
// 3: 呼び出しの行 [1040,690,840,110] に add(0, 3)。
// 4: 戻り値 3 [1480,690,400,110]、totalHours の値 3。
// 5: hours の値 4、呼び出しの欄は空。
// 6: add(3, 4)。
// 7: 戻り値 7、totalHours の値 7、ピンクの枠 [1352,282,506,136]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  HoursCanvas,
  HoursCode,
  HoursDiagram,
  pink,
  useMotionTime,
  violet,
} from "./hours-total-parts";

export default function HoursTotalTrace({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8, 0.8]);
  const out = (beat: number) => 1 - progress(beat, 0, 0.15);
  const swapIn = (beat: number) => progress(beat, 0.15, 0.4);
  const callCall = "mergeHours(totalHours, hours)";
  return (
    <HoursCanvas>
      <HoursCode
        time={time}
        lit={[
          { at: beats[0].start, lines: [8] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
          { at: beats[5].start, lines: [3] },
          { at: beats[6].start, lines: [4] },
        ]}
        underlines={[
          { line: 8, text: "add", color: violet, from: beats[0].start, to: beats[1].start },
          { line: 2, text: "totalHours", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 3, text: "hours", color: pink, from: beats[2].start, to: beats[3].start },
          { line: 4, text: callCall, color: violet, from: beats[3].start, to: beats[4].start },
          { line: 4, text: "totalHours =", color: blue, from: beats[4].start, to: beats[5].start },
          { line: 4, text: callCall, color: violet, from: beats[6].start, to: beats[7].start },
          { line: 4, text: "totalHours =", color: blue, from: beats[7].start },
        ]}
      />
      <HoursDiagram
        frame={progress(0, 0, 0.3)}
        mergeShow={progress(0, 0.1, 0.4)}
        totalShow={progress(1, 0, 0.3)}
        hoursShow={progress(2, 0, 0.3)}
        total0={progress(1, 0.1, 0.4) * out(4)}
        total3={swapIn(4) * out(7)}
        total7={swapIn(7)}
        hours3={progress(2, 0.1, 0.4) * out(5)}
        hours4={swapIn(5)}
        callShow={progress(3, 0, 0.3)}
        call03={progress(3, 0.1, 0.4) * (1 - progress(5, 0, 0.2))}
        result3={swapIn(4) * (1 - progress(5, 0, 0.2))}
        call34={progress(6, 0.1, 0.4)}
        result7={swapIn(7)}
        ring={progress(7, 0.4, 0.7)}
      />
    </HoursCanvas>
  );
}
