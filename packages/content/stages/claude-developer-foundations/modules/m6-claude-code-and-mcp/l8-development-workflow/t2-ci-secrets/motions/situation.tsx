// 文と動きの対応 (場面 → やりたいこと → 問い。左に手元、右に CI)
// 0 「手元では、在庫レポートを要約できています。」手元の札・ロボット・レポートの札と緑のチェック。
// 1 「この要約を、毎朝 CI で動かしたいと思います。」右に CI の枠が出て、レポートから矢印が伸びる。
// 2 「CI で動かすには、キーを渡す必要があります。」CI の枠に、空の鍵穴の破線の枠 (紫)。
// 3 「キーを、どう渡せばよいでしょうか。」鍵穴の横に疑問の印。
//
// 主な矩形 [x, y, 幅, 高さ]: 手元 [160,260,620,520]、CI [1140,260,620,520]、鍵穴の枠 [1260,560,380,130]。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { Arrow, Check, colors, Question, Robot } from "./lib/parts";

function Panel({ x, title, amount }: { x: number; title: string; amount: number }) {
  return (
    <Appear x={x + 310} y={520} amount={amount}>
      <rect
        x={-310}
        y={-260}
        width={620}
        height={520}
        rx={28}
        fill={colors.soft}
        stroke={colors.gray}
        strokeWidth={4}
      />
      <text y={-200} textAnchor="middle" fontSize={40} fontWeight={700} fill={colors.ink}>
        {title}
      </text>
    </Appear>
  );
}

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [2.2, 2.6, 2.4, 1.8]);
  const home = progress(at(0), 0, 0.5);
  const ci = progress(at(1), 0, 0.5);
  const slot = progress(at(2), 0, 0.4);
  const ask = progress(at(3), 0, 0.4);
  return (
    <Stage>
      <Panel x={160} title="手元" amount={home} />
      <Robot x={340} y={470} size={300} amount={home} />
      <Appear x={600} y={470} amount={progress(at(0), 0.3, 0.5)}>
        <rect
          x={-90}
          y={-110}
          width={180}
          height={220}
          rx={14}
          fill="white"
          stroke={colors.gray}
          strokeWidth={4}
        />
        {[-60, -20, 20].map((y) => (
          <rect key={y} x={-60} y={y} width={120} height={12} rx={6} fill={colors.gray} />
        ))}
        <text y={86} textAnchor="middle" fontSize={26} fontWeight={600} fill={colors.ink}>
          在庫レポート
        </text>
      </Appear>
      <Check x={690} y={375} amount={progress(at(0), 0.8, 0.4)} />
      <Arrow x1={800} y1={470} x2={1120} y2={470} amount={progress(at(1), 0.2, 0.6)} />
      <Panel x={1140} title="CI" amount={ci} />
      <Appear x={1450} y={430} amount={ci}>
        <rect
          x={-190}
          y={-70}
          width={380}
          height={140}
          rx={16}
          fill="white"
          stroke={colors.gray}
          strokeWidth={4}
        />
        <text y={12} textAnchor="middle" fontSize={34} fontWeight={600} fill={colors.ink}>
          要約の実行
        </text>
      </Appear>
      <Appear x={1450} y={625} amount={slot}>
        <rect
          x={-190}
          y={-65}
          width={380}
          height={130}
          rx={18}
          fill="none"
          stroke={colors.key}
          strokeWidth={5}
          strokeDasharray="14 10"
        />
        <path
          d="M -52 0 a 20 20 0 1 1 0.1 0 M -32 0 H 56 M 34 0 V 18 M 52 0 V 16"
          fill="none"
          stroke={colors.key}
          strokeWidth={9}
          strokeLinecap="round"
          opacity={0.9}
        />
      </Appear>
      <Question x={1700} y={625} amount={ask} />
    </Stage>
  );
}
