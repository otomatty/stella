// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、棟は外側の関数を呼ぶときに渡します。」6 行目を明るくし、「makeShelfStamp の中」の枠を出す。
// 1 「外側の引数 wing に西が入ります。」2 行目の wing に青の下線。青の箱「"西"」を出す。
// 2 「棚番号は返した関数の引数です。」3 行目を明るくし、紫の内側の関数 (shelfNo の欄は空) を出す。
// 3 「返す関数は、外側の引数を読みます。」4 行目の wing に青の下線。関数から箱へのつながりの線を出す。
// 4 「関数が返ったあとも、作ったときの wing を読めます。」6 行目の west に紫の下線。枠の外に west の札と関数への線を出す。
// 5 (term) 「関数と、作られた場所の環境を合わせてクロージャと呼びます。」1〜5 行目を明るくし、関数と箱をピンクの枠で囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,326]、1 行 45px)
// 0: 枠 [1044,188,832,330]。
// 1: 0 に wing の箱 [1080,290,270,172] を追加。
// 2: 1 に内側の関数 [1440,290,400,172]、shelfNo の欄 [1480,365,320,70] を追加。
// 3: 2 に線 [1360,366,80,20] を追加。
// 4: 3 に west の札 [1520,590,240,88] と線を追加。
// 5: 4 に囲み [1064,270,792,206] を追加。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  StampCanvas,
  StampCode,
  StampDiagram,
  stampLines,
  useMotionTime,
  violet,
} from "./stamp-parts";

export default function StampBuild({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.5, 0.5, 0.6, 0.6, 0.7]);
  // 用語の文 (term) は beats に入らないので、最後の文が終わってから囲みを出す。
  const wrapAt = beats[4].end;
  const wrap = Math.min(1, Math.max(0, (time - wrapAt) / 0.4));
  return (
    <StampCanvas>
      <StampCode
        time={time}
        lines={stampLines}
        lit={[
          { at: beats[0].start, lines: [6] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [6] },
          { at: wrapAt, lines: [1, 2, 3, 4, 5] },
        ]}
        underlines={[
          { line: 2, text: "wing", color: blue, from: beats[1].start, to: beats[2].start },
          { line: 4, text: "wing", color: blue, from: beats[3].start, to: beats[4].start },
          { line: 6, text: "west", color: violet, from: beats[4].start, to: wrapAt },
        ]}
      />
      <StampDiagram
        frameReveal={progress(0)}
        boxReveal={progress(1)}
        functionReveal={progress(2)}
        linkDraw={progress(3)}
        tagReveal={progress(4)}
        groupReveal={wrap}
      />
    </StampCanvas>
  );
}
