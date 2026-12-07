// 文と動きの対応 (左に 2 つのサーバー、右に注文サポート)
// 0 「注文サポートで使える MCP サーバーが、2 つあります。」右に青い注文サポートの札。左に紫のサーバーの札 2 つ。
// 1 「1 つは、公開された URL で動く、配送状況サーバーです。」上の札に「公開された URL」。
// 2 「もう 1 つは、社内の PC で動く、在庫ファイルのサーバーです。」下の札に「社内の PC で npx 起動」。
// 3 「この 2 つを、注文サポートから使いたいと思います。」ピンクの点線の矢印を 2 本。
// 4 「どちらの道でつなげばよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Box, colors, QuestionMark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.8, 4.2, 3.2, 2.0]);
  return (
    <Stage>
      <Box
        x={1500}
        y={535}
        w={420}
        h={150}
        color={colors.app}
        title="注文サポート"
        amount={progress(at(0), 0, 0.5)}
      />
      <Box
        x={400}
        y={300}
        w={520}
        h={150}
        color={colors.server}
        title="配送状況サーバー"
        sub={progress(at(1), 0.3, 0.4) > 0.5 ? "公開された URL" : undefined}
        amount={progress(at(0), 0.4, 0.5)}
      />
      <Box
        x={400}
        y={770}
        w={520}
        h={150}
        color={colors.server}
        title="在庫ファイルのサーバー"
        font={30}
        sub={progress(at(2), 0.3, 0.4) > 0.5 ? "社内の PC で npx 起動" : undefined}
        amount={progress(at(0), 0.7, 0.5)}
      />
      <Arrow
        from={{ x: 1290, y: 500 }}
        to={{ x: 680, y: 340 }}
        color={colors.accent}
        dashed
        draw={progress(at(3), 0.4, 0.7)}
      />
      <Arrow
        from={{ x: 1290, y: 570 }}
        to={{ x: 680, y: 730 }}
        color={colors.accent}
        dashed
        draw={progress(at(3), 1.2, 0.7)}
      />
      <QuestionMark x={960} y={600} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
