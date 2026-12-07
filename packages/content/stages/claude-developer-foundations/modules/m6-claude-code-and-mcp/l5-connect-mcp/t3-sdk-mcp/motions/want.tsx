// 文と動きの対応 (左に利用者、中央にエージェント、下にサーバー)
// 0 「注文サポートのエージェントを、Agent SDK で作っています。」中央上に青いエージェントの札。
// 1 「利用者が、注文の状況を尋ねてきました。」左に「注文の状況を教えて」の札。エージェントへ矢印。
// 2 「注文状況サーバーのツールを、エージェントに使わせたいと思います。」下に紫のサーバーの札。ピンクの点線の矢印。
// 3 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Box, Chip, colors, QuestionMark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 2.8, 4.2, 1.6]);
  return (
    <Stage>
      <Box
        x={1200}
        y={300}
        w={560}
        h={140}
        color={colors.app}
        title="注文サポートのエージェント"
        font={30}
        amount={progress(at(0), 0, 0.5)}
      />
      <Chip
        x={380}
        y={300}
        text="注文の状況を教えて"
        color={colors.app}
        dashed
        font={32}
        amount={progress(at(1), 0, 0.5)}
      />
      <Arrow
        from={{ x: 640, y: 300 }}
        to={{ x: 900, y: 300 }}
        color={colors.app}
        draw={progress(at(1), 0.5, 0.6)}
      />
      <Box
        x={1200}
        y={770}
        w={560}
        h={150}
        color={colors.server}
        title="注文状況サーバー"
        sub="MCP サーバー"
        amount={progress(at(2), 0, 0.5)}
      />
      <Arrow
        from={{ x: 1200, y: 375 }}
        to={{ x: 1200, y: 690 }}
        color={colors.accent}
        dashed
        draw={progress(at(2), 1.2, 0.8)}
      />
      <QuestionMark x={1000} y={600} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
