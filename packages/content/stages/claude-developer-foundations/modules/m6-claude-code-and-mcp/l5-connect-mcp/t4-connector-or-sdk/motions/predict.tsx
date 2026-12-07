// 文と動きの対応 (左に MCP コネクター、右に 2 つのサーバー。予想させる)
// 0 「API の MCP コネクターで、2 つのサーバーにつなげるでしょうか。」左に MCP コネクターの札、右に 2 つのサーバーの札。
// 1 「配送状況サーバーと、在庫ファイルのサーバーを、それぞれ考えます。」2 本の点線の矢印にピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Box, colors, QuestionMark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Predict({ beats }: MotionProps) {
  const at = useBeats(beats, [4.0, 4.4]);
  return (
    <Stage>
      <Box
        x={420}
        y={535}
        w={440}
        h={150}
        color={colors.ink}
        title="MCP コネクター"
        amount={progress(at(0), 0, 0.5)}
      />
      <Box
        x={1500}
        y={300}
        w={520}
        h={150}
        color={colors.server}
        title="配送状況サーバー"
        sub="公開された URL"
        amount={progress(at(0), 1.0, 0.5)}
      />
      <Box
        x={1500}
        y={770}
        w={520}
        h={150}
        color={colors.server}
        title="在庫ファイルのサーバー"
        font={30}
        sub="社内の PC で npx 起動"
        amount={progress(at(0), 1.6, 0.5)}
      />
      <Arrow
        from={{ x: 660, y: 500 }}
        to={{ x: 1220, y: 340 }}
        color={colors.accent}
        dashed
        draw={progress(at(1), 0, 0.6)}
      />
      <Arrow
        from={{ x: 660, y: 570 }}
        to={{ x: 1220, y: 730 }}
        color={colors.accent}
        dashed
        draw={progress(at(1), 0.4, 0.6)}
      />
      <QuestionMark x={950} y={420} size={110} amount={progress(at(1), 0.8, 0.4)} />
      <QuestionMark x={950} y={720} size={110} amount={progress(at(1), 1.0, 0.4)} />
    </Stage>
  );
}
