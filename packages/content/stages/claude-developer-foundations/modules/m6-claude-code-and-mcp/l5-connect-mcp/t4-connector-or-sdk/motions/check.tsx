// 文と動きの対応 (左に mcp_servers のコード、右に MCP コネクターと 2 つのサーバー)
// 0 「配送状況サーバーは、url を書いて、コネクターでつなげます。」4 行目を明るくし url に紫の下線。右上にコネクター、左下に配送状況サーバー。実線の矢印と ○。
// 1 「在庫ファイルのサーバーは、手元で動く stdio のサーバーです。」右下に在庫ファイルのサーバー (社内の PC・stdio)。
// 2 「コネクターは、HTTP で公開されたサーバーにしかつなげません。」1〜5 行目を明るくする。
// 3 「だから、在庫ファイルのサーバーには、直接つなげません。」在庫ファイルのサーバーへの点線の矢印に ✕。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { connector, PANE, violet } from "./lib/code-lines";
import { Arrow, Box, colors, Mark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function Check({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 3.8, 3.8, 3.6]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Stage>
      <CodePane
        lines={connector}
        {...PANE}
        time={frame / fps}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[2].start, lines: [0, 1, 2, 3, 4] },
        ]}
        underlines={[
          {
            line: 3,
            text: "https://mcp.example.com/sse",
            color: violet,
            from: beats[0].start,
            to: beats[2].start,
          },
        ]}
      />
      <Box
        x={1470}
        y={230}
        w={440}
        h={120}
        color={colors.ink}
        title="MCP コネクター"
        amount={progress(at(0), 0, 0.5)}
      />
      <Box
        x={1230}
        y={780}
        w={380}
        h={150}
        color={colors.server}
        title="配送状況サーバー"
        font={28}
        sub="公開された URL"
        subFont={24}
        amount={progress(at(0), 0.6, 0.5)}
      />
      <Arrow
        from={{ x: 1420, y: 295 }}
        to={{ x: 1290, y: 700 }}
        color={colors.server}
        draw={progress(at(0), 1.4, 0.6)}
      />
      <Mark x={1290} y={500} kind="check" size={26} amount={progress(at(0), 2.0, 0.3)} />
      <Box
        x={1700}
        y={780}
        w={380}
        h={150}
        color={colors.server}
        title="在庫ファイル"
        font={28}
        sub="社内の PC・stdio"
        subFont={24}
        amount={progress(at(1), 0, 0.5)}
      />
      <Arrow
        from={{ x: 1530, y: 295 }}
        to={{ x: 1660, y: 700 }}
        color={colors.gray}
        dashed
        draw={progress(at(1), 0.8, 0.6)}
      />
      <Mark x={1655} y={500} kind="cross" size={26} amount={progress(at(3), 0.5, 0.3)} />
    </Stage>
  );
}
