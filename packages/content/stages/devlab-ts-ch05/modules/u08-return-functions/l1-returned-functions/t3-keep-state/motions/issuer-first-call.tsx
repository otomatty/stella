// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、makeSeatIssuerを呼ぶとnextSeatの箱ができます。」2 行目の nextSeat に青の下線。枠と箱「10」を出す。
// 1 「続けて、内側の関数ができます。」3〜6 行目を明るくし、紫の内側の関数を出す。
// 2 「内側の関数は、nextSeat とつながったまま返ります。」8 行目の issue に紫の下線。つながりを強調し、issue の札を出す。
// 3 「issue を呼ぶと、つながった nextSeat を一つ進めます。」9 行目を書き、4 行目を明るくする。箱の値を 11 に替える。
// 4 「進めた 11 が、一度目の結果です。」9 行目を明るくし、結果に 11 を出す。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,257,976,446]、1 行 39px)
// 0: 枠 [1044,188,832,330]、箱 [1080,290,270,172]。
// 1: 0 に内側の関数 [1530,316,310,120] を追加。
// 2: 1 に issue [1575,552,220,80] を追加。枠を薄くして箱への線を強調する。
// 3: 箱は 11。線の強調を消す。
// 4: 3 に結果 [1080,546,350,254]、札「11」 [1191,617,128,72] を追加。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  IssuerCanvas,
  IssuerCode,
  IssuerDiagram,
  useMotionTime,
  violet,
} from "./issuer-parts";

export default function IssuerFirstCall({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.5, 0.5, 0.7, 0.95, 0.65]);
  return (
    <IssuerCanvas>
      <IssuerCode
        time={time}
        callsShown={0}
        lit={[
          { at: beats[0].start, lines: [2] },
          { at: beats[1].start, lines: [3, 4, 5, 6] },
          { at: beats[2].start, lines: [8] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [9] },
        ]}
        underlines={[
          { line: 2, text: "nextSeat", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 8, text: "issue", color: violet, from: beats[2].start, to: beats[3].start },
        ]}
        swaps={[{ line: 9, at: beats[3].start }]}
      />
      <IssuerDiagram
        seat={10}
        boxReveal={progress(0)}
        functionReveal={progress(1)}
        linkDraw={progress(2)}
        issueReveal={progress(2, 0.2, 0.55)}
        linkFocus={progress(2, 0.12, 0.42) * (1 - progress(3))}
        change={progress(3, 0.25, 0.8)}
        firstResult={progress(4, 0, 0.5)}
      />
    </IssuerCanvas>
  );
}
