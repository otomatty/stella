// 文と動きの対応 (左にコード、右にアプリ・Messages API・サーバー)
// 0 「コードでは、公開サーバーを mcp_servers の 1 件として書きます。」2〜3 行目を明るくする。右にアプリ・API・サーバーの札と、API からサーバーへの点線の矢印。
// 1 「url には、https で始まる、サーバーの URL を書きます。」3 行目を明るくし URL に紫の下線。サーバーの札に URL を出す。
// 2 「name には、このサーバーを指す名前を付けます。」2 行目を明るくし orders に紫の下線。サーバーの下に orders の札。
// 3 「次に、tools の mcp_toolset で、同じ名前を指定します。」4〜5 行目を明るくし orders に紫の下線。API の札に mcp_toolset を出し、矢印が紫の実線になって orders と添える。
// (用語「MCP コネクター」の文は共通処理が重ねて出すので、beats には入らない。以降の番号は beats の添字)
// 4 「これで、Messages API から、サーバーのツールを使えます。」ツールの札がサーバーから API へ上がり、API の札をピンクの枠で囲む。
// 5 「ベータ機能なので、betas に指定を書きます。」7 行目を明るくする。API の札に「ベータ」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { PANE, request, violet } from "./lib/code-lines";
import { Arrow, Box, Chip, colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const X = 1470;
export default function How({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.4, 3.0, 3.6, 3.0, 3.2]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const named = progress(at(3), 0.6, 0.6);
  const lift = progress(at(4), 0.2, 1.2);
  const apiFrame = progress(at(4), 0.2, 0.3) * (1 - progress(at(5), 0, 0.2));
  return (
    <Stage>
      <CodePane
        lines={request}
        {...PANE}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2, 3] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [4, 5] },
          { at: beats[4].start, lines: [2, 3, 4, 5] },
          { at: beats[5].start, lines: [6] },
        ]}
        underlines={[
          {
            line: 3,
            text: "https://mcp.example.com/sse",
            color: violet,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 2, text: "orders", color: violet, from: beats[2].start, to: beats[3].start },
          { line: 5, text: "orders", color: violet, from: beats[3].start, to: beats[4].start },
        ]}
      />
      <Box
        x={X}
        y={190}
        w={480}
        h={100}
        color={colors.app}
        title="注文サポートのアプリ"
        font={30}
        amount={progress(at(0), 0, 0.5)}
      />
      <Box
        x={X}
        y={470}
        w={540}
        h={190}
        color={colors.ink}
        title="Messages API"
        amount={progress(at(0), 0.2, 0.5)}
        frame={apiFrame}
      />
      <Arrow
        from={{ x: X, y: 245 }}
        to={{ x: X, y: 360 }}
        color={colors.app}
        draw={progress(at(0), 0.6, 0.5)}
      />
      <Chip
        x={X}
        y={520}
        text="mcp_toolset"
        mono
        color={colors.server}
        font={28}
        amount={progress(at(3), 0, 0.4)}
      />
      <Box
        x={X}
        y={810}
        w={480}
        h={140}
        color={colors.server}
        title="注文状況サーバー"
        sub={progress(at(1), 0.3, 0.4) > 0.5 ? "https://mcp.example.com/sse" : undefined}
        subFont={22}
        amount={progress(at(0), 1.0, 0.5)}
      />
      <Arrow
        from={{ x: X, y: 575 }}
        to={{ x: X, y: 735 }}
        color={colors.ink}
        dashed
        draw={progress(at(0), 1.8, 0.6) * (1 - named)}
      />
      <Arrow
        from={{ x: X, y: 575 }}
        to={{ x: X, y: 735 }}
        color={colors.server}
        draw={named}
        label="orders"
        labelMono
        labelDx={-100}
        labelDy={0}
      />
      <Chip
        x={X}
        y={925}
        text="orders"
        mono
        color={colors.server}
        solid
        font={26}
        amount={progress(at(2), 0.3, 0.4)}
      />
      <g opacity={lift > 0 ? 1 : 0}>
        <Chip
          x={X + 190}
          y={770 - lift * 130}
          text="ツール"
          color={colors.server}
          font={28}
          opacity={1 - progress(at(5), 0, 0.3)}
        />
      </g>
      <Chip
        x={X + 330}
        y={400}
        text="ベータ"
        color={colors.accent}
        solid
        font={28}
        amount={progress(at(5), 0.2, 0.4)}
      />
    </Stage>
  );
}
