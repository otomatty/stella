// 文と動きの対応 (左にコード。6 行目が allowedTools に書き換わる。右は fail の続き)
// 0 「許可は、allowedTools に書きます。」6 行目を allowedTools の行に書き換え、明るくする。
// 1 「名前は、mcp、サーバー名、ツール名を、アンダースコア 2 つでつなぎます。」6 行目を明るくする。ツールの札が mcp__orders__ツール名 になる。
// 2 「サーバー名は、mcpServers に付けたキーです。」2 行目と 6 行目の orders に紫の下線。札の orders と、サーバーの札の orders をピンクの枠で囲む。
// 3 「最後を * にすると、そのサーバーのツールをまとめて許可できます。」6 行目の * に下線。札が mcp__orders__* になる。
// 4 「これで、エージェントは、ツールを呼べます。」鍵が消え、矢印が青の実線になって ○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { allow, options, PANE, violet } from "./lib/code-lines";
import { Arrow, Box, colors, Mark, ToolChip } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const X = 1470;
export default function Fix({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 4.4, 3.0, 4.6, 3.0]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const named = progress(at(1), 0.8, 0.4);
  const star = progress(at(3), 1.2, 0.4);
  const parts =
    star > 0.5
      ? [{ text: "mcp__" }, { text: "orders", color: violet }, { text: "__*" }]
      : named > 0.5
        ? [{ text: "mcp__" }, { text: "orders", color: violet }, { text: "__ツール名" }]
        : [{ text: "注文を調べるツール" }];
  const open = progress(at(4), 0, 0.4);
  return (
    <Stage>
      <CodePane
        lines={options}
        {...PANE}
        time={time}
        swaps={[{ line: 5, to: allow, at: beats[0].start + 0.3 }]}
        lit={[
          { at: beats[0].start, lines: [5] },
          { at: beats[2].start, lines: [1, 5] },
          { at: beats[3].start, lines: [5] },
          { at: beats[4].start, lines: [1, 2, 3, 4, 5] },
        ]}
        underlines={[
          { line: 1, text: "orders", color: violet, from: beats[2].start, to: beats[3].start },
          { line: 5, text: "orders", color: violet, from: beats[2].start, to: beats[3].start },
          {
            line: 5,
            text: "*",
            color: colors.accent,
            from: beats[3].start + 1.2,
            to: beats[4].start,
          },
        ]}
      />
      <Box x={X} y={250} w={480} h={120} color={colors.app} title="エージェント" />
      <ToolChip
        x={X}
        y={550}
        parts={parts}
        font={30}
        locked={1 - open}
        frame={progress(at(2), 0.4, 0.3) * (1 - progress(at(3), 0, 0.2))}
      />
      <Box
        x={X}
        y={830}
        w={480}
        h={130}
        color={colors.server}
        title="注文状況サーバー"
        sub="orders"
      />
      <Arrow from={{ x: X, y: 765 }} to={{ x: X, y: 630 }} color={colors.server} />
      <Arrow
        from={{ x: X, y: 310 }}
        to={{ x: X, y: 470 }}
        color={colors.gray}
        dashed
        draw={1 - open}
      />
      <Arrow from={{ x: X, y: 310 }} to={{ x: X, y: 470 }} color={colors.app} draw={open} />
      <Mark x={X + 80} y={390} kind="check" size={26} amount={progress(at(4), 0.5, 0.3)} />
    </Stage>
  );
}
