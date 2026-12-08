// 文と動きの対応 (左にエージェント、右に社内の基盤)
// 0 「夜間に、エージェントが返品の問い合わせを集計します。」ロボットと月が出る。
// 1 「集計は、社内の注文台帳を読むツールを使います。」右に社内の枠、台帳、ツールの札。ロボットからツールへ矢印。
// 2 「台帳は、社内の基盤からしか開けません。」台帳に鍵が掛かる。
// 3 「ツールは社内で動かし、ループの運用は任せたいと思います。」ツールの札を青の枠で囲み、ロボットの上に紫の「運用は任せる」の札。
// 4 「どこで動かせばよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear } from "./lib/shared";
import { Arrow, Frame, Pill, QuestionMark, Robot, colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.4, 3.4, 4.6, 1.8]);
  const lock = progress(at(2), 0.3, 0.4);
  return (
    <Stage>
      <Robot x={40} y={250} size={760} amount={progress(at(0), 0, 0.5)} />
      <Appear x={170} y={220} amount={progress(at(0), 0.4, 0.5)}>
        <circle r={62} fill={colors.gray} />
        <circle cx={26} cy={-12} r={56} fill="white" />
      </Appear>
      <Appear x={1000} y={300} amount={progress(at(1), 0, 0.5)}>
        <text x={26} y={-20} fontSize={32} fontWeight={700} fill={colors.own}>
          社内の基盤
        </text>
        <rect
          width={840}
          height={480}
          rx={26}
          fill="white"
          stroke={colors.own}
          strokeWidth={6}
          strokeDasharray="18 12"
        />
        <rect x={540} y={170} width={250} height={200} rx={16} fill={colors.gray} />
        <rect x={570} y={210} width={190} height={10} rx={5} fill="white" />
        <rect x={570} y={246} width={190} height={10} rx={5} fill="white" />
        <rect x={570} y={282} width={130} height={10} rx={5} fill="white" />
        <text x={665} y={422} textAnchor="middle" fontSize={30} fontWeight={600} fill={colors.ink}>
          注文台帳
        </text>
      </Appear>
      <Appear x={1000 + 665} y={300 + 170} amount={lock}>
        <rect x={-34} y={-6} width={68} height={52} rx={10} fill={colors.ink} />
        <path
          d="M -20 -6 V -26 A 20 20 0 0 1 20 -26 V -6"
          fill="none"
          stroke={colors.ink}
          strokeWidth={9}
          strokeLinecap="round"
        />
      </Appear>
      <Pill
        x={1260}
        y={560}
        text="台帳を読むツール"
        color={colors.own}
        font={30}
        amount={progress(at(1), 0.8, 0.4)}
        frame={0}
      />
      <Arrow
        from={{ x: 700, y: 560 }}
        to={{ x: 1090, y: 560 }}
        color={colors.ink}
        draw={progress(at(1), 1.2, 0.6)}
        width={5}
      />
      <Arrow
        from={{ x: 1460, y: 560 }}
        to={{ x: 1530, y: 560 }}
        color={colors.ink}
        draw={progress(at(1), 1.6, 0.5)}
        width={5}
      />
      <Frame x={1070} y={502} width={380} height={116} amount={progress(at(3), 0.3, 0.3)} rx={24} />
      <Pill
        x={400}
        y={230}
        text="運用は任せる"
        color={colors.anthropic}
        solid
        font={32}
        amount={progress(at(3), 1.6, 0.4)}
      />
      <QuestionMark x={880} y={400} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
