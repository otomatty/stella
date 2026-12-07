// 文と動きの対応 (左に問い合わせの山、右に Claude)
// 0 「夜の間に、問い合わせが 5,000 件たまっています。」左に問い合わせの札 3 枚と省略の「…」が出る。
// 1 「いまは、1 件ずつ順に Claude へ送っています。」矢印が出て、札が 1 枚ずつ Claude へ動く。
// 2 「急ぎの返事ではないので、まとめて送りたいと思います。」札が山に戻り、山の周りにピンクの破線の枠が出る。
// 3 「問い合わせをどう束ねればよいでしょうか。」矢印の上にピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 問い合わせの山 [200,300,360,520]、Claude [1380,430,360,160]、破線の枠 [170,270,420,440]

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Caption, colors, Ticket } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

const ROWS = [360, 480, 600];
const FROM = 380;
const TO = 1300;

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.4, 4.2, 2.4]);
  const send = at(1);
  const frame = progress(at(2), 0, 0.4);
  const back = progress(at(2), 0, 0.4);
  return (
    <Stage>
      {ROWS.map((y, i) => {
        // 札は 1 枚ずつ、順に Claude の側へ動く
        const move = progress(send, 0.5 + i * 0.9, 0.8) * (1 - back);
        return (
          <Appear
            key={y}
            x={FROM + (TO - FROM) * move}
            y={y}
            amount={progress(at(0), i * 0.4, 0.4)}
            opacity={1 - progress(send, 0.5 + i * 0.9 + 0.7, 0.2) * (1 - back)}
          >
            <Ticket
              label={`ticket-${i + 1}`}
              color={colors.muted}
              width={240}
              height={84}
              font={30}
            />
          </Appear>
        );
      })}
      <Appear x={FROM} y={715} amount={progress(at(0), 1.2, 0.4)}>
        <text textAnchor="middle" fontSize={64} fontWeight={700} fill={colors.muted}>
          ⋮
        </text>
      </Appear>
      <Appear x={FROM} y={830} amount={progress(at(0), 1.2, 0.4)}>
        <Caption x={0} y={0} size={34}>
          夜にたまった 5,000 件
        </Caption>
      </Appear>
      <Appear x={1560} y={480} amount={progress(at(1), 0, 0.4)}>
        <rect x={-190} y={-80} width={380} height={160} rx={24} fill={colors.violet} />
        <Caption x={0} y={16} size={48} color="white">
          Claude
        </Caption>
      </Appear>
      <Arrow x1={700} x2={1340} y={480} amount={progress(at(1), 0.1, 0.5)} />
      <Appear x={FROM} y={600} amount={frame}>
        <rect
          x={-210}
          y={-190}
          width={420}
          height={400}
          rx={20}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          strokeDasharray="12 10"
        />
      </Appear>
      <Appear x={1020} y={430} amount={progress(at(3), 0, 0.4)}>
        <text textAnchor="middle" fontSize={96} fontWeight={700} fill={colors.accent}>
          ?
        </text>
      </Appear>
    </Stage>
  );
}
