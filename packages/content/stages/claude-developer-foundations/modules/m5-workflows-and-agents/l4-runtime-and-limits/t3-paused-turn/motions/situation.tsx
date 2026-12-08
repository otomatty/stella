// 文と動きの対応 (左に注文サポート、右に Anthropic のサーバー)
// 0 「注文サポートが、出版社の告知を web_search で調べて答えます。」アプリの箱と問い合わせの札、ロボットと web_search の札が出て、右向きの矢印が伸びる。
// 1 「web_search は、Anthropic が動かすサーバーツールです。」ロボットと web_search を紫の点線の枠が囲む。
// 2 「検索が長引くと、応答が途中で返ってくることがあります。」左向きの矢印に「途中の応答」の札。
// 3 「その続きを、受け取りたいと思います。」点線の矢印が右向きに伸び、「続き」の札。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors, Pill, QuestionMark, Robot } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [4.8, 4.6, 4.4, 3.2, 1.8]);
  return (
    <Stage>
      <Appear x={100} y={400} amount={progress(at(0), 0, 0.5)}>
        <rect width={460} height={220} rx={26} fill="white" stroke={colors.user} strokeWidth={6} />
        <text x={230} y={100} textAnchor="middle" fontSize={40} fontWeight={700} fill={colors.ink}>
          注文サポート
        </text>
        <text x={230} y={160} textAnchor="middle" fontSize={30} fill={colors.ink}>
          (アプリ)
        </text>
      </Appear>
      <Pill
        x={330}
        y={330}
        text="告知を調べて"
        color={colors.user}
        solid
        font={30}
        amount={progress(at(0), 0.3, 0.4)}
      />
      <Robot x={1130} y={230} size={700} amount={progress(at(0), 0.4, 0.5)} />
      <Pill
        x={1480}
        y={780}
        text="web_search"
        color={colors.assistant}
        font={30}
        mono
        amount={progress(at(0), 1.4, 0.4)}
      />
      <Arrow
        from={{ x: 590, y: 480 }}
        to={{ x: 1040, y: 480 }}
        color={colors.user}
        draw={progress(at(0), 2.0, 0.8)}
      />
      <Appear x={1060} y={250} amount={progress(at(1), 0.2, 0.5)}>
        <rect
          width={740}
          height={600}
          rx={26}
          fill="none"
          stroke={colors.assistant}
          strokeWidth={6}
          strokeDasharray="18 12"
        />
        <text x={24} y={-20} fontSize={32} fontWeight={700} fill={colors.assistant}>
          Anthropic のサーバー
        </text>
      </Appear>
      <Arrow
        from={{ x: 1040, y: 580 }}
        to={{ x: 590, y: 580 }}
        color={colors.accent}
        draw={progress(at(2), 1.0, 0.8)}
      />
      <Pill
        x={815}
        y={640}
        text="途中の応答"
        color={colors.accent}
        font={30}
        amount={progress(at(2), 1.2, 0.4)}
      />
      <g opacity={progress(at(3), 0.3, 0.4)}>
        <path
          d="M 590 740 L 1030 740"
          stroke={colors.user}
          strokeWidth={6}
          strokeDasharray="16 12"
          fill="none"
        />
        <path
          d="M 1008 726 L 1030 740 L 1008 754"
          stroke={colors.user}
          strokeWidth={6}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <Pill
        x={815}
        y={810}
        text="続き"
        color={colors.user}
        font={30}
        amount={progress(at(3), 0.5, 0.4)}
      />
      <QuestionMark x={330} y={900} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
