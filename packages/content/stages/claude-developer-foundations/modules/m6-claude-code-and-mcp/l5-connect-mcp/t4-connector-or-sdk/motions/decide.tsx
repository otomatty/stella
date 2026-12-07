// 文と動きの対応 (左に「サーバーの説明に書いてあるもの」、右につなぎ方)
// 0 「つなぎ方は、サーバーの置き場所で選びます。」左の 2 つの札 (URL がある・起動コマンドがある)。
// 1 「公開された URL があるサーバーは、コネクターで API から使えます。」URL がある → MCP コネクターの札。
// 2 「Agent SDK でも、URL があれば、HTTP か SSE でつなげます。」URL がある → Agent SDK の札 (http か sse)。
// 3 「コマンドで起動するサーバーは、Agent SDK の stdio でつなぎます。」起動コマンドがある → Agent SDK の札 (stdio)。
// 4 「コネクターで使えるのは、MCP の機能のうち、ツールの呼び出しだけです。」コネクターの札の上に「ツールの呼び出しだけ」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Box, Chip, colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Decide({ beats }: MotionProps) {
  const at = useBeats(beats, [2.6, 3.8, 3.6, 4.0, 4.2]);
  return (
    <Stage>
      <Chip
        x={380}
        y={390}
        text="URL がある"
        color={colors.server}
        font={34}
        amount={progress(at(0), 0, 0.5)}
      />
      <Chip
        x={380}
        y={770}
        text="起動コマンドがある"
        color={colors.server}
        font={34}
        amount={progress(at(0), 0.5, 0.5)}
      />
      <Box
        x={1380}
        y={300}
        w={640}
        h={140}
        color={colors.ink}
        title="MCP コネクター"
        amount={progress(at(1), 0.3, 0.5)}
      />
      <Arrow
        from={{ x: 560, y: 360 }}
        to={{ x: 1040, y: 300 }}
        color={colors.server}
        draw={progress(at(1), 0.8, 0.6)}
      />
      <Box
        x={1380}
        y={520}
        w={640}
        h={140}
        color={colors.app}
        title="Agent SDK"
        sub="HTTP か SSE"
        subFont={26}
        amount={progress(at(2), 0, 0.5)}
      />
      <Arrow
        from={{ x: 560, y: 410 }}
        to={{ x: 1040, y: 500 }}
        color={colors.server}
        draw={progress(at(2), 0.5, 0.6)}
      />
      <Box
        x={1380}
        y={790}
        w={640}
        h={140}
        color={colors.app}
        title="Agent SDK"
        sub="stdio"
        amount={progress(at(3), 0, 0.5)}
      />
      <Arrow
        from={{ x: 580, y: 770 }}
        to={{ x: 1040, y: 790 }}
        color={colors.server}
        draw={progress(at(3), 0.5, 0.6)}
      />
      <Chip
        x={1380}
        y={170}
        text="ツールの呼び出しだけ"
        color={colors.accent}
        font={30}
        amount={progress(at(4), 0, 0.5)}
      />
    </Stage>
  );
}
