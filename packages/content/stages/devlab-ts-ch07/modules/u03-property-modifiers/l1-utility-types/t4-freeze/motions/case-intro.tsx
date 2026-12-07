// 文と動きの対応 (全体 1920×960、下 120px は字幕の領域)
// 0 「町の図書室の掲示板に、掲示ケースがあります。」ケースが上から降りてくる。
// 1 「ケースの中には、貸出の決まりが入っています。」中の札に「貸出日数 14日」「貸出冊数 5冊」が出る。
// 2 「利用者に、この決まりを書き換えられないようにしたいと思います。」
//   札をピンクの枠で囲み、右に鉛筆と、ピンクの禁止の印が出る。
// 3 「型だけでなく、実行時にも書き換えを止めるには、どう書けばよいでしょうか。」ケースの上にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 0: ケース [400,250,640,470]。
// 1: 0 に札の中身。日数 [460,290,245,140]、冊数 [735,290,245,140]。
// 2: 1 に枠 [430,280,580,270]、鉛筆と禁止の印 [1230,380,320,220]。
// 3: 2 に「?」 [730,70,160,160]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Canvas, Display, easeOut, Frame, pink, useMotionTime } from "./case-parts";

export default function CaseIntro({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [2.4, 2.6, 3.4, 4.4]);
  const show = easeOut(progress(0, 0, 0.6));
  const contents = easeOut(progress(1, 0.2, 0.6));
  const wish = easeOut(progress(2, 0.3, 0.8));
  const question = easeOut(progress(3, 0.2, 0.7));
  const drop = 80 * (1 - show);
  return (
    <Canvas>
      <g transform={`translate(0 ${-drop})`}>
        <Display x={400} y={250} opacity={show} cardOpacity={contents} />
      </g>
      <Frame x={430} y={280} width={580} height={270} opacity={wish} />
      <g opacity={wish} transform="translate(1390 490)">
        <g transform="rotate(-35)">
          <rect x={-120} y={-22} width={190} height={44} rx={8} fill="#3A3A44" />
          <polygon points="70,-22 125,0 70,22" fill="#0E0E10" />
        </g>
        <circle r={125} fill="none" stroke={pink} strokeWidth={14} />
        <line
          x1={-88}
          y1={-88}
          x2={88}
          y2={88}
          stroke={pink}
          strokeWidth={14}
          strokeLinecap="round"
        />
      </g>
      <text
        x={810}
        y={150}
        fill={pink}
        fontSize={170}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
        opacity={question}
      >
        ?
      </text>
    </Canvas>
  );
}
