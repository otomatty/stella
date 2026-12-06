// 文と動きの対応と文末の主要矩形[x, y, 幅, 高さ]。
// 固定配置は問題と同じ。右上に回数[1450,64,340,100]、右に出口[1450,256,340,148]を足します。
// 0: B に緑のチェック。canUse と seatNo === 8 の 2 行の札は初期位置[38,264,328,132]で、回数は 0。
// 1: A を囲み、席 4 の枠を一瞬出してから A に赤いバツ。canUse と回数はそのまま。
// 2: B を囲み、2 回の説明へ進みます。
// 3: canUse が 2 行のまま先に下へ降り、席 4 の下[356,494,328,132]に着くと回数を 1 にします。
// 4: 席 4 に赤いバツと false。canUse と回数 1 はそのまま。
// 5: canUse が席 8 の下[656,494,328,132]に着くと回数を 2 にします。
// 6: 席 8 に緑のチェックと true。canUse と回数 2 はそのまま。
// 7: 席 8 の上端から出口の上端へ矢印を伸ばし、出口に true を出します。
// 8: 席 11 を不透明度 0.3 にして、下の中心[1120,560]に「呼ばれない」を出します。
//    回数 2 を枠で囲みます。
// 9: C に赤いバツ。回数 2 と出口の true はそのまま。

import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  blue,
  CanUseCard,
  canUseStart,
  Choices,
  Diagram,
  FocusFrame,
  grey,
  mono,
  Reveal,
  Seats,
  seat4X,
  seat8X,
  seatTop,
  useBeatProgress,
} from "./stop-early-parts";

const counterY = 114;
const rightX = 1620;
const rightWidth = 340;
const resultY = 330;

export default function StopEarlyTrace({ beats }: MotionProps) {
  const progress = useBeatProgress(beats);
  const aFocus = progress(1, 0, 0.22) * (1 - progress(2, 0, 0.2));
  const seatFocus = progress(1, 0.16, 0.38) * (1 - progress(1, 0.55, 0.8));
  const bFocus = progress(2, 0, 0.25) * (1 - progress(3, 0, 0.2));
  const drop = progress(3, 0, 0.2);
  const firstCall = progress(3, 0.2, 0.65);
  const secondCall = progress(5, 0, 0.52);
  const count = Number(firstCall === 1) + Number(secondCall === 1);
  const returnPath = progress(7, 0, 0.55);
  const arrowHead = progress(7, 0.5, 0.6);
  const result = progress(7, 0.58, 0.82);
  const skipped = progress(8, 0, 0.48);
  const counterFocus = progress(8, 0.1, 0.42) * (1 - progress(9, 0, 0.22));

  return (
    <Diagram>
      <Seats
        show={1}
        firstFocus={seatFocus}
        firstVerdict={progress(4, 0, 0.36)}
        secondVerdict={progress(6, 0, 0.36)}
        skipped={skipped}
      />
      <CanUseCard
        x={canUseStart.x + (seat4X - canUseStart.x) * firstCall + (seat8X - seat4X) * secondCall}
        y={canUseStart.y + (560 - canUseStart.y) * drop}
        show={1}
      />
      <Choices
        show={1}
        aFocus={aFocus}
        aCross={progress(1, 0.72, 0.98)}
        bCheck={progress(0, 0, 0.36)}
        bFocus={bFocus}
        cCross={progress(9, 0.45, 0.75)}
      />

      <g transform={`translate(${rightX} ${counterY})`}>
        <rect x={-rightWidth / 2} y={-50} width={rightWidth} height={100} rx={22} fill={grey} />
        <text x={-43} fontSize={36}>
          判定の回数
        </text>
        <text x={103} fontFamily={mono} fontSize={64}>
          {count}
        </text>
        <FocusFrame width={rightWidth} height={100} opacity={counterFocus} />
      </g>

      <g transform={`translate(${rightX} ${resultY})`}>
        <rect x={-rightWidth / 2} y={-74} width={rightWidth} height={148} rx={22} fill={grey} />
        <text y={-36} fontSize={36}>
          <tspan fontFamily={mono} fontSize={48}>
            hasDesk
          </tspan>{" "}
          の結果
        </text>
        <Reveal x={0} y={32} show={result}>
          <text fontFamily={mono} fontSize={56}>
            true
          </text>
        </Reveal>
      </g>
      <path
        d={`M${seat8X} ${seatTop} V196 H${rightX} V${seatTop}`}
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - returnPath}
        opacity={returnPath > 0 ? 1 : 0}
        fill="none"
        stroke={blue}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <path
        d={`M${rightX - 13} ${seatTop - 16} l13 16 l13 -16`}
        opacity={arrowHead}
        fill="none"
        stroke={blue}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Diagram>
  );
}
