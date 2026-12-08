// 文と動きの対応 (注文の仕組みと 2 つのアプリ)
// 0 「注文サポートには、注文の状況を調べる仕組みがあります。」左に「注文の仕組み」の札。
// 1 「この仕組みを、チャットのアプリから使いたいと思います。」右上にチャットのアプリ。点線の矢印で仕組みへ。
// 2 「開発の補助のアプリからも、使いたいと思います。」右下に開発の補助のアプリ。点線の矢印で仕組みへ。
// 3 「どうすればよいでしょうか。」中央にピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Box, colors, QuestionMark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats, [2.6, 3.2, 2.6, 1.6]);
  return (
    <Stage>
      <Box
        x={420}
        y={520}
        w={460}
        h={160}
        color={colors.ink}
        title="注文の仕組み"
        amount={progress(at(0), 0, 0.5)}
      />
      <Box
        x={1480}
        y={300}
        w={460}
        h={160}
        color={colors.app}
        title="チャットのアプリ"
        amount={progress(at(1), 0, 0.5)}
      />
      <Box
        x={1480}
        y={740}
        w={460}
        h={160}
        color={colors.app}
        title="開発の補助のアプリ"
        amount={progress(at(2), 0, 0.5)}
      />
      <Arrow
        from={{ x: 1250, y: 330 }}
        to={{ x: 660, y: 470 }}
        color={colors.accent}
        dashed
        draw={progress(at(1), 1.0, 0.7)}
      />
      <Arrow
        from={{ x: 1250, y: 710 }}
        to={{ x: 660, y: 570 }}
        color={colors.accent}
        dashed
        draw={progress(at(2), 1.0, 0.7)}
      />
      <QuestionMark x={950} y={600} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
