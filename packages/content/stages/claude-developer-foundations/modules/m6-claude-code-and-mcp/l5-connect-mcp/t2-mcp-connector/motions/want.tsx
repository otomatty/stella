// 文と動きの対応 (上からアプリ・Messages API・公開サーバー)
// 0 「注文サポートのアプリは、Messages API を呼んでいます。」アプリと Messages API の札、間に矢印。
// 1 「注文状況サーバーが、公開された MCP サーバーとして用意されています。」下に紫のサーバーの札。
// 2 「このサーバーのツールを、リクエストから使いたいと思います。」サーバーとの間にピンクの点線の矢印。
// 3 「サーバーとやり取りする処理は、自分では書きたくありません。」アプリの横に「MCP クライアント」の点線の札と ✕。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Box, Chip, colors, Mark, QuestionMark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 3.8, 3.2, 3.6, 1.6]);
  return (
    <Stage>
      <Box
        x={960}
        y={190}
        w={520}
        h={120}
        color={colors.app}
        title="注文サポートのアプリ"
        amount={progress(at(0), 0, 0.5)}
      />
      <Box
        x={960}
        y={470}
        w={520}
        h={120}
        color={colors.ink}
        title="Messages API"
        amount={progress(at(0), 0.4, 0.5)}
      />
      <Arrow
        from={{ x: 960, y: 255 }}
        to={{ x: 960, y: 405 }}
        color={colors.app}
        draw={progress(at(0), 1.4, 0.6)}
      />
      <Box
        x={960}
        y={820}
        w={520}
        h={140}
        color={colors.server}
        title="注文状況サーバー"
        sub="公開された MCP サーバー"
        subFont={24}
        amount={progress(at(1), 0, 0.5)}
      />
      <Arrow
        from={{ x: 960, y: 535 }}
        to={{ x: 960, y: 745 }}
        color={colors.accent}
        dashed
        draw={progress(at(2), 0.6, 0.7)}
      />
      <Chip
        x={1480}
        y={190}
        text="MCP クライアント"
        color={colors.gray}
        dashed
        amount={progress(at(3), 0, 0.4)}
      />
      <Mark x={1290} y={190} kind="cross" size={26} amount={progress(at(3), 0.5, 0.3)} />
      <QuestionMark x={1260} y={640} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
