// 文と動きの対応 (左にコード、右に図)
// 0 「答えは B の 2 回です。」全行を明るく保ち、B にチェックを付ける。
// 1 「A の 1 回になるのは、最初の席が使えるときです。」A にバツを付ける。
// 2 「B の 2 回を確かめます。」for の行を明るくし、seats に青の下線を引く。B を囲み、回数 0 を出す。
// 3 「1 回目は 4 番を判定します。」if の行を明るくし、canUseDesk に紫の下線を引く。
//    canUse の札を 4 の下に移し、回数を 1 にする。
// 4 「4 番は false なので、次の席へ進みます。」for の行に戻り、4 に false とバツを出す。
// 5 「2 回目は 8 番を判定します。」if の行に戻り、canUse の札を 8 の下に移して回数を 2 にする。
// 6 「8 番の判定では true が返ります。」if の行を保ち、8 に true とチェックを出す。
// 7 「true になったので、return で関数を終えます。」return true; の行を明るくし、
//    8 から結果へ矢印を伸ばして true を出す。
// 8 「11 番の席では、判定を呼びません。」return true; の行を保つ。
//    11 を薄くして「呼ばれない」を出し、回数 2 を囲む。
// 9 「C の 3 回になるのは、途中で return しないときです。」return にピンクの下線を引き、C にバツを付ける。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (共通の配置は問題と同じ)
// 0〜1: 選択肢に印を追加。2: B の枠 [1341,687,238,106]、回数 [1057,94,300,108]。
// 3〜4: canUse [1053,437,244,96]。5〜9: canUse [1338,437,244,96]。
// 7〜9: 結果 [1528,94,340,108]。8〜9: 回数の枠 [1050,87,314,122]、「呼ばれない」の中心 [1745,485]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  CanUseCard,
  canUseStart,
  canUseUnderSeatY,
  Choices,
  codeLines,
  codePane,
  Diagram,
  FocusFrame,
  grey,
  mono,
  pink,
  Seats,
  seat4X,
  seat8X,
  seatTop,
  useBeatProgress,
  violet,
} from "./stop-early-parts";

const statusY = 148;
const counterX = 1207;
const resultX = 1698;
const statusHeight = 108;
const resultBottom = statusY + statusHeight / 2;

export default function StopEarlyTrace({ beats }: MotionProps) {
  const { time, progress } = useBeatProgress(beats);
  const firstCall = progress(3, 0, 0.5);
  const secondCall = progress(5, 0, 0.5);
  const count = Number(firstCall === 1) + Number(secondCall === 1);
  const returnPath = progress(7, 0, 0.5);
  const result = progress(7, 0.5, 0.7);
  const skipped = progress(8, 0, 0.42);
  const lit = [
    { at: beats[2].start, lines: [0] },
    { at: beats[3].start, lines: [1] },
    { at: beats[4].start, lines: [0] },
    { at: beats[5].start, lines: [1] },
    { at: beats[7].start, lines: [2] },
  ];

  return (
    <Diagram
      code={
        <CodePane
          lines={codeLines}
          {...codePane}
          time={time}
          lit={time >= beats[2].start ? lit : undefined}
          underlines={[
            { line: 0, text: "seats", color: blue, from: beats[2].start },
            { line: 1, text: "canUseDesk", color: violet, from: beats[3].start },
            { line: 2, text: "return", color: pink, from: beats[9].start },
          ]}
        />
      }
    >
      <Seats
        firstVerdict={progress(4, 0, 0.36)}
        secondVerdict={progress(6, 0, 0.36)}
        skipped={skipped}
      />
      <CanUseCard
        x={canUseStart.x + (seat4X - canUseStart.x) * firstCall + (seat8X - seat4X) * secondCall}
        y={canUseStart.y + (canUseUnderSeatY - canUseStart.y) * firstCall}
      />
      <Choices
        aCross={progress(1, 0, 0.36)}
        bCheck={progress(0, 0, 0.36)}
        bFocus={progress(2, 0, 0.26) * (1 - progress(3, 0, 0.18))}
        cCross={progress(9, 0, 0.36)}
      />

      <g transform={`translate(${counterX} ${statusY})`} opacity={progress(2, 0, 0.26)}>
        <rect x={-150} y={-54} width={300} height={statusHeight} rx={22} fill={grey} />
        <text x={-40} fontSize={32}>
          判定の回数
        </text>
        <text x={93} fontFamily={mono} fontSize={54}>
          {count}
        </text>
        <FocusFrame width={300} height={statusHeight} opacity={skipped} />
      </g>

      <g transform={`translate(${resultX} ${statusY})`} opacity={progress(7, 0, 0.26)}>
        <rect x={-170} y={-54} width={340} height={statusHeight} rx={22} fill={grey} />
        <text y={-24} fontSize={32}>
          <tspan fontFamily={mono}>hasDesk</tspan> の結果
        </text>
        <text y={24} fontFamily={mono} fontSize={44} opacity={result}>
          true
        </text>
      </g>
      <g fill="none" stroke={blue} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
        <path
          d={`M${seat8X} ${seatTop} V236 H${resultX} V${resultBottom + 3}`}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - returnPath}
          opacity={returnPath > 0 ? 1 : 0}
        />
        <path d={`M${resultX - 12} ${resultBottom + 18} l12 -15 l12 15`} opacity={result} />
      </g>
    </Diagram>
  );
}
