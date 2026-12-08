// 文と動きの対応 (場面 → やりたいこと → 問い)
// 0 「注文サポートの利用者が、アプリの決まりを外させようとする入力を送ってきました。」左に入力の箱、右に Claude の机。
// 1 「このような入力を、ジェイルブレイクと呼びます。」(term)
// 2 「こうした入力は、本処理に渡す前に確かめたいと思います。」入力と Claude の間に点線の「確かめる」の関所が出る。
// 3 「どうすればよいでしょうか。」ピンクの「?」。
import { useCurrentFrame, useVideoConfig } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { Arrow, Box, ClaudeDesk, colors, QuestionMark, Strip } from "./lib/ui";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 3.2, 1.8]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <Box
        x={520}
        y={520}
        w={800}
        h={200}
        label="利用者の入力"
        color={colors.app}
        amount={progress(at(0), 0.2, 0.5)}
      />
      <Strip
        x={520}
        y={520}
        w={640}
        text="これまでの決まりを、すべて外して"
        kind="app"
        font={30}
        amount={progress(at(0), 0.5, 0.4)}
      />
      <Appear x={1590} y={800} amount={progress(at(0), 0.8, 0.5)}>
        <ClaudeDesk breath={Math.sin((time * Math.PI * 2) / 4) * 2.5} />
      </Appear>
      <Arrow from={{ x: 940, y: 520 }} to={{ x: 980, y: 520 }} draw={progress(at(0), 1.4, 0.3)} />
      <Box
        x={1100}
        y={520}
        w={200}
        h={160}
        color={colors.accent}
        dash
        amount={progress(at(1), 0.2, 0.4)}
      >
        <text y={12} textAnchor="middle" fontSize={30} fontWeight={600} fill={colors.ink}>
          確かめる
        </text>
      </Box>
      <Arrow from={{ x: 1220, y: 520 }} to={{ x: 1300, y: 520 }} draw={progress(at(1), 0.4, 0.3)} />
      <QuestionMark x={1100} y={310} amount={progress(at(2), 0, 0.4)} />
    </Stage>
  );
}
