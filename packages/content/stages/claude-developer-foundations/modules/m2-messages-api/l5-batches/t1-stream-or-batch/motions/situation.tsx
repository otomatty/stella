// 文と動きの対応 (中央に Claude、左にお客様、右に問い合わせの束)
// 0 「注文サポートに、送り方の違う処理が 2 つあります。」Claude が出る。
// 1 「1 つは、お客様が画面で返事を待っています。」左にお客様が出て、Claude へ矢印。
// 2 「もう 1 つは、夜の間に、問い合わせ 5,000 件を分類します。」右に問い合わせの束が出て、Claude へ矢印。
// 3 「それぞれに合う送り方を選びたいと思います。」矢印の上にピンクの破線の枠が出る。
// 4 「どうすればよいでしょうか。」破線の枠にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// お客様 [80,260,520,520]、Claude [750,310,420,420]、問い合わせの束 [1350,330,420,360]

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Robot, Customer } from "./lib/art";
import { Arrow, Caption, colors, Ticket } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const STACK = [
  { dx: -14, dy: 70 },
  { dx: 10, dy: 0 },
  { dx: -6, dy: -70 },
];

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 2.4, 3.2, 2.4, 1.4]);
  const ask = progress(at(3), 0, 0.4);
  const mark = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <Appear x={960} y={500} amount={progress(at(0), 0, 0.5)}>
        <Robot />
        <Caption x={0} y={250} size={34}>
          Claude
        </Caption>
      </Appear>
      <Appear x={340} y={500} amount={progress(at(1), 0, 0.5)}>
        <Customer />
        <Caption x={0} y={300} size={32}>
          画面で待つお客様
        </Caption>
      </Appear>
      <Arrow x1={620} x2={780} y={500} amount={progress(at(1), 0.4, 0.5)} />
      <Appear x={1560} y={470} amount={progress(at(2), 0, 0.5)}>
        {STACK.map((s) => (
          <g key={s.dy} transform={`translate(${s.dx} ${s.dy})`}>
            <Ticket label="問い合わせ" color={colors.muted} width={280} height={84} font={30} />
          </g>
        ))}
        <Caption x={0} y={190} size={32}>
          夜の分類 5,000 件
        </Caption>
      </Appear>
      <Arrow x1={1340} x2={1150} y={470} amount={progress(at(2), 0.5, 0.5)} />
      {[
        { x: 700, w: 160 },
        { x: 1245, w: 160 },
      ].map((box) => (
        <Appear key={box.x} x={box.x} y={500} amount={ask}>
          <rect
            x={-box.w / 2}
            y={-60}
            width={box.w}
            height={120}
            rx={16}
            fill="none"
            stroke={colors.accent}
            strokeWidth={4}
            strokeDasharray="12 10"
          />
          <text
            y={30}
            textAnchor="middle"
            fontSize={80}
            fontWeight={700}
            fill={colors.accent}
            opacity={mark}
          >
            ?
          </text>
        </Appear>
      ))}
    </Stage>
  );
}
