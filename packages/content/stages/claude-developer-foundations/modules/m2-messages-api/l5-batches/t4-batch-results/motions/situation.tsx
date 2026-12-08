// 文と動きの対応 (左に時計とバッチ、中央に Claude、右に結果のファイルの空き)
// 0 「夜の 19 時 30 分に、問い合わせ 120 件のバッチを送りました。」時計 (19:30) とバッチの束が出て、Claude へ矢印。
// 1 「分類の結果を、翌朝の集計に使いたいと思います。」右に結果の空きがピンクの破線で出る。
// 2 「送ってすぐ、結果を取りに行きます。」ピンクの矢印が、右の空きから Claude へ向かう。
// 3 「結果は返ってくるでしょうか。」空きにピンクの「?」が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 時計 [150,300,200,200]、束 [150,560,300,150]、Claude [760,390,380,150]、結果の空き [1480,330,300,330]
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Caption, colors, Ticket } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 3.4, 2.6, 2.0]);
  return (
    <Stage>
      <Appear x={300} y={380} amount={progress(at(0), 0, 0.5)}>
        <circle r={100} fill="none" stroke={colors.muted} strokeWidth={10} />
        <path
          d="M 0 -60 V 0 L 40 24"
          fill="none"
          stroke={colors.muted}
          strokeWidth={10}
          strokeLinecap="round"
        />
        <Caption x={0} y={160} size={44} mono>
          19:30
        </Caption>
      </Appear>
      <Appear x={300} y={700} amount={progress(at(0), 0.6, 0.5)}>
        {[44, 0, -44].map((dy) => (
          <g key={dy} transform={`translate(${-dy / 4} ${dy})`}>
            <Ticket label="ticket" color={colors.blue} width={240} height={70} font={26} />
          </g>
        ))}
        <Caption x={0} y={100} size={32}>
          120 件のバッチ
        </Caption>
      </Appear>
      <Arrow x1={520} x2={730} y={560} amount={progress(at(0), 1.4, 0.5)} />
      <Appear x={950} y={560} amount={progress(at(0), 1.2, 0.5)}>
        <rect x={-190} y={-75} width={380} height={150} rx={24} fill={colors.violet} />
        <Caption x={0} y={16} size={48} color="white">
          Claude
        </Caption>
      </Appear>
      <Appear x={1560} y={560} amount={progress(at(1), 0, 0.5)}>
        <rect
          x={-150}
          y={-170}
          width={300}
          height={340}
          rx={16}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          strokeDasharray="12 10"
        />
        <Caption x={0} y={210} size={32}>
          分類の結果
        </Caption>
        <text
          y={40}
          textAnchor="middle"
          fontSize={120}
          fontWeight={700}
          fill={colors.accent}
          opacity={progress(at(3), 0, 0.4)}
        >
          ?
        </text>
      </Appear>
      <g opacity={progress(at(2), 0, 0.4)}>
        <Arrow x1={1380} x2={1160} y={560} amount={progress(at(2), 0, 0.5)} color={colors.accent} />
      </g>
    </Stage>
  );
}
