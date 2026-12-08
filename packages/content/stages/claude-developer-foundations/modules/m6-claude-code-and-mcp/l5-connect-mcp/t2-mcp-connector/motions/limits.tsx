// 文と動きの対応 (中央に MCP コネクター、左につなぐ先、右に使える機能)
// 0 「コネクターには、使える範囲があります。」中央の札。
// 1 「つなげるのは、HTTP で公開されたサーバーです。」左上に「公開された HTTP のサーバー」と ○。矢印。
// 2 「手元で動く stdio のサーバーには、直接つなげません。」左下に「手元の stdio のサーバー」と ✕。点線の矢印。
// 3 「MCP の機能のうち、使えるのはツールの呼び出しだけです。」右上に「ツールの呼び出し」と ○、右下に「それ以外の機能」と ✕。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Box, Chip, colors, Mark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Limits({ beats }: MotionProps) {
  const at = useBeats(beats, [2.2, 3.0, 3.6, 4.0]);
  return (
    <Stage>
      <Box
        x={960}
        y={520}
        w={380}
        h={150}
        color={colors.ink}
        title="MCP コネクター"
        amount={progress(at(0), 0, 0.5)}
      />
      <Chip
        x={380}
        y={300}
        text="公開された HTTP のサーバー"
        color={colors.server}
        font={32}
        amount={progress(at(1), 0, 0.4)}
      />
      <Arrow
        from={{ x: 640, y: 340 }}
        to={{ x: 790, y: 460 }}
        color={colors.server}
        draw={progress(at(1), 0.5, 0.5)}
      />
      <Mark x={95} y={300} kind="check" size={30} amount={progress(at(1), 0.9, 0.3)} />
      <Chip
        x={380}
        y={740}
        text="手元の stdio のサーバー"
        color={colors.server}
        font={32}
        amount={progress(at(2), 0, 0.4)}
      />
      <Arrow
        from={{ x: 620, y: 700 }}
        to={{ x: 790, y: 590 }}
        color={colors.gray}
        dashed
        draw={progress(at(2), 0.5, 0.5)}
      />
      <Mark x={128} y={740} kind="cross" size={30} amount={progress(at(2), 0.9, 0.3)} />
      <Chip
        x={1520}
        y={300}
        text="ツールの呼び出し"
        color={colors.app}
        font={32}
        amount={progress(at(3), 0, 0.4)}
      />
      <Arrow
        from={{ x: 1130, y: 460 }}
        to={{ x: 1290, y: 340 }}
        color={colors.app}
        draw={progress(at(3), 0.5, 0.5)}
      />
      <Mark x={1715} y={300} kind="check" size={30} amount={progress(at(3), 0.9, 0.3)} />
      <Chip
        x={1520}
        y={740}
        text="それ以外の機能"
        color={colors.gray}
        font={32}
        amount={progress(at(3), 1.2, 0.4)}
      />
      <Arrow
        from={{ x: 1130, y: 590 }}
        to={{ x: 1290, y: 700 }}
        color={colors.gray}
        dashed
        draw={progress(at(3), 1.7, 0.5)}
      />
      <Mark x={1700} y={740} kind="cross" size={30} amount={progress(at(3), 2.2, 0.3)} />
    </Stage>
  );
}
