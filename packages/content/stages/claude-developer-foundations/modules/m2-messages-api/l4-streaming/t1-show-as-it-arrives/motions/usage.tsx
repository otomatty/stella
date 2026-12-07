// 文と動きの対応 (図だけ。コードに書かれていない通信の話)
// 0 「max_tokens の大きいリクエストは、応答に長い時間がかかります。」リクエストの札から応答の箱へ長い矢印。「長くかかる」の札。
// 1 「ネットワークによっては、待っている間に通信が切られます。」矢印の途中に ✕ と「通信が切れる」の札。
// 2 「そのため、ストリーミングかバッチで送ります。」リクエストの札から 2 つの札へ矢印。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, Chip, colors, Cross, MONO, progress, Stage, useBeats } from "./lib/kit";

export default function Usage({ beats }: MotionProps) {
  const at = useBeats(beats, [4.2, 4.0, 3.2]);
  return (
    <Stage>
      <Appear x={420} y={330} amount={progress(at(0), 0, 0.5)}>
        <rect width={500} height={190} rx={20} fill={colors.gray} />
        <text
          x={250}
          y={86}
          textAnchor="middle"
          fontSize={44}
          fontWeight={700}
          fontFamily={MONO}
          fill={colors.assistant}
        >
          max_tokens
        </text>
        <text x={250} y={140} textAnchor="middle" fontSize={34} fontWeight={600} fill={colors.ink}>
          大きな値
        </text>
      </Appear>
      <Appear x={1500} y={330} amount={progress(at(0), 0.2, 0.5)}>
        <rect width={260} height={190} rx={20} fill="white" stroke={colors.user} strokeWidth={5} />
        <text x={130} y={112} textAnchor="middle" fontSize={40} fontWeight={700} fill={colors.ink}>
          応答
        </text>
      </Appear>
      <Arrow
        from={{ x: 950, y: 425 }}
        to={{ x: 1470, y: 425 }}
        color={colors.ink}
        draw={progress(at(0), 0.5, 1.2)}
      />
      <Chip
        x={1210}
        y={350}
        text="長くかかる"
        color={colors.accent}
        amount={progress(at(0), 1.4, 0.4)}
      />
      <Cross x={1210} y={425} size={30} amount={progress(at(1), 0, 0.3)} />
      <Chip
        x={1210}
        y={520}
        text="通信が切れる"
        color={colors.error}
        solid
        amount={progress(at(1), 0.4, 0.4)}
      />
      <Arrow
        from={{ x: 600, y: 540 }}
        to={{ x: 600, y: 700 }}
        color={colors.user}
        draw={progress(at(2), 0.1, 0.5)}
      />
      <Arrow
        from={{ x: 760, y: 540 }}
        to={{ x: 1100, y: 700 }}
        color={colors.assistant}
        draw={progress(at(2), 0.4, 0.5)}
      />
      <Chip
        x={600}
        y={760}
        text="ストリーミング"
        color={colors.user}
        solid
        font={36}
        amount={progress(at(2), 0.2, 0.4)}
      />
      <Chip
        x={1180}
        y={760}
        text="バッチ"
        color={colors.assistant}
        solid
        font={36}
        amount={progress(at(2), 0.5, 0.4)}
      />
    </Stage>
  );
}
