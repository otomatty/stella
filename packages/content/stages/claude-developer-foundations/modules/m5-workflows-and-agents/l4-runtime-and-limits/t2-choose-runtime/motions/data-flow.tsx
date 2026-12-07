// 文と動きの対応 (左に自社の基盤、右に Anthropic のサービス)
// 0 「自社のサンドボックスでも、会話の履歴は Anthropic に届きます。」右向きの矢印に「会話の履歴」の札。
// 1 「ツールの結果も、Anthropic に送られます。」右向きの 2 本目の矢印に「ツールの結果」の札。
// 2 「自社に残るのは、サンドボックスのファイルとプロセスです。」左の枠の中の「ファイルとプロセス」をピンクの枠で囲む。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear } from "./lib/shared";
import { Arrow, Frame, Pill, Robot, colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function DataFlow({ beats }: MotionProps) {
  const at = useBeats(beats, [4.2, 3.0, 4.2]);
  return (
    <Stage>
      <Appear x={120} y={260} amount={1}>
        <text x={320} y={-24} textAnchor="middle" fontSize={34} fontWeight={700} fill={colors.own}>
          自社の基盤
        </text>
        <rect width={640} height={460} rx={26} fill="white" stroke={colors.own} strokeWidth={6} />
        <rect x={60} y={70} width={520} height={100} rx={18} fill={colors.own} />
        <text
          x={320}
          y={134}
          textAnchor="middle"
          fontFamily='"JetBrains Mono", monospace'
          fontSize={38}
          fontWeight={600}
          fill="white"
        >
          worker
        </text>
        <rect x={60} y={250} width={520} height={130} rx={18} fill={colors.gray} />
        <text x={320} y={300} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.ink}>
          サンドボックスの
        </text>
        <text x={320} y={348} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.ink}>
          ファイルとプロセス
        </text>
        <Frame x={48} y={238} width={544} height={154} amount={progress(at(2), 0.3, 0.3)} rx={24} />
      </Appear>
      <Robot x={1180} y={180} size={560} amount={1} />
      <Appear x={1160} y={260} amount={1}>
        <text
          x={300}
          y={-24}
          textAnchor="middle"
          fontSize={34}
          fontWeight={700}
          fill={colors.anthropic}
        >
          Anthropic
        </text>
        <rect
          width={600}
          height={460}
          rx={26}
          fill="none"
          stroke={colors.anthropic}
          strokeWidth={6}
        />
        <text x={300} y={410} textAnchor="middle" fontSize={32} fontWeight={600} fill={colors.ink}>
          Managed Agents のサービス
        </text>
      </Appear>
      <Arrow
        from={{ x: 780, y: 360 }}
        to={{ x: 1150, y: 360 }}
        color={colors.accent}
        draw={progress(at(0), 0.5, 0.6)}
      />
      <Pill
        x={965}
        y={310}
        text="会話の履歴"
        color={colors.accent}
        font={28}
        amount={progress(at(0), 0.6, 0.4)}
      />
      <Arrow
        from={{ x: 780, y: 560 }}
        to={{ x: 1150, y: 560 }}
        color={colors.accent}
        draw={progress(at(1), 0.3, 0.6)}
      />
      <Pill
        x={965}
        y={510}
        text="ツールの結果"
        color={colors.accent}
        font={28}
        amount={progress(at(1), 0.4, 0.4)}
      />
    </Stage>
  );
}
