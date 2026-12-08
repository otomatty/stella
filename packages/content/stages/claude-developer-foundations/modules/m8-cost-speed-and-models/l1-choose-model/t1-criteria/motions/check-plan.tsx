// 文と動きの対応 (評価のセットで確かめる計画)
// 0 「どちらの始め方でも、選んだモデルは評価のセットで確かめます。」「評価のセット」の見出しと、白紙の札 3 枚。
// 1 「評価のセットは、実際の問い合わせで作ります。」札に問い合わせの文が入り、ピンクの枠で囲む。
// 2 「正確さと、返事の質と、特殊な問い合わせへの対応を比べます。」比べる観点の札 3 枚が順に出る。
// 3 「性能と費用の釣り合いを見て、使うモデルを決めます。」性能と費用の札が天びんの両端に出る。
//
// 主な矩形 [x, y, 幅, 高さ]: 評価のセット [140,300,520,420]、観点 [820,300,420,100] ほか、天びん [1320,380,500,380]。

import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, Card, colors, Pill, progress, Stage, useBeats } from "./lib/kit";

const ITEMS = ["返品したいです", "届いた商品が違います", "注文を取り消したいです"];
const POINTS = ["正確さ", "返事の質", "特殊な問い合わせ"];

export default function CheckPlan({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 2.6, 4, 3]);
  return (
    <Stage>
      <Appear x={400} y={250} amount={progress(at(0), 0, 0.4)}>
        <text textAnchor="middle" fontSize={44} fontWeight={700} fill={colors.ink}>
          評価のセット
        </text>
      </Appear>
      {ITEMS.map((text, i) => (
        <Card
          key={text}
          x={400}
          y={380 + i * 150}
          w={520}
          h={110}
          lines={[text]}
          font={32}
          amount={progress(at(1), i * 0.15, 0.4)}
          frame={progress(at(1), 0.3 + i * 0.15, 0.3)}
        />
      ))}
      {ITEMS.map((text, i) => (
        <Appear
          key={`blank-${text}`}
          x={400}
          y={380 + i * 150}
          amount={progress(at(0), 0.3 + i * 0.25, 0.4)}
          opacity={1 - progress(at(1), 0, 0.3)}
        >
          <rect
            x={-260}
            y={-55}
            width={520}
            height={110}
            rx={20}
            fill="white"
            stroke={colors.gray}
            strokeWidth={4}
          />
        </Appear>
      ))}
      <Arrow x1={700} y1={530} x2={840} y2={530} draw={progress(at(2), 0, 0.5)} />
      {POINTS.map((text, i) => (
        <Card
          key={text}
          x={1060}
          y={380 + i * 150}
          w={420}
          h={100}
          lines={[text]}
          font={34}
          amount={progress(at(2), 0.4 + i * 0.7, 0.4)}
        />
      ))}
      <g transform="translate(1590 600)">
        <Appear amount={progress(at(3), 0, 0.4)}>
          <path d="M -40 120 L 40 120 L 0 20 Z" fill={colors.gray} />
          <line
            x1={-200}
            y1={20}
            x2={200}
            y2={20}
            stroke={colors.ink}
            strokeWidth={8}
            strokeLinecap="round"
          />
        </Appear>
        <Pill
          x={-200}
          y={-30}
          text="性能"
          font={34}
          fill={colors.power}
          color="white"
          amount={progress(at(3), 0.2, 0.4)}
        />
        <Pill
          x={200}
          y={-30}
          text="費用"
          font={34}
          fill={colors.cost}
          color="white"
          amount={progress(at(3), 0.4, 0.4)}
        />
      </g>
    </Stage>
  );
}
