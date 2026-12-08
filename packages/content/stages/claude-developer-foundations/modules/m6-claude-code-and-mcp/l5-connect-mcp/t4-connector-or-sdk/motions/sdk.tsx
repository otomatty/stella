// 文と動きの対応 (左に stdio のコード、右にエージェントと、社内の PC の中のサーバー)
// 0 「Agent SDK では、コマンドを書いて stdio でつなぎます。」2〜5 行目を明るくし command に紫の下線。右上にエージェントの札。
// 1 「コマンドで起動したサーバーは、手元のプロセスとして動きます。」2 行目を明るくする。右に「社内の PC」の点線の枠と、中に在庫ファイルのサーバー。
// 2 「使うツールは、これまでどおり allowedTools で許可します。」7 行目を明るくする。
// 3 「これで、在庫ファイルのサーバーにも、つなげます。」エージェントからサーバーへ矢印と ○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { PANE, stdio, violet } from "./lib/code-lines";
import { Appear } from "./lib/shared";
import { Arrow, Box, colors, Mark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const X = 1470;
export default function Sdk({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 4.0, 3.8, 3.0]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Stage>
      <CodePane
        lines={stdio}
        {...PANE}
        y={260}
        time={frame / fps}
        lit={[
          { at: beats[0].start, lines: [1, 2, 3, 4] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [6] },
          { at: beats[3].start, lines: [0, 1, 2, 3, 4, 5, 6] },
        ]}
        underlines={[
          { line: 1, text: "command", color: violet, from: beats[0].start, to: beats[1].start },
        ]}
      />
      <Box
        x={X}
        y={200}
        w={440}
        h={110}
        color={colors.app}
        title="エージェント"
        amount={progress(at(0), 0.4, 0.5)}
      />
      <Appear x={X} y={680} amount={progress(at(1), 0.3, 0.5)}>
        <rect
          x={-280}
          y={-210}
          width={560}
          height={420}
          rx={24}
          fill="none"
          stroke={colors.gray}
          strokeWidth={6}
          strokeDasharray="14 10"
        />
        <text x={-250} y={-165} fontSize={30} fontWeight={600} fill={colors.ink}>
          社内の PC
        </text>
      </Appear>
      <Box
        x={X}
        y={720}
        w={440}
        h={140}
        color={colors.server}
        title="在庫ファイルのサーバー"
        font={28}
        sub="stdio"
        amount={progress(at(1), 0.8, 0.5)}
      />
      <Arrow
        from={{ x: X, y: 255 }}
        to={{ x: X, y: 640 }}
        color={colors.app}
        draw={progress(at(3), 0.2, 0.7)}
      />
      <Mark x={X + 70} y={400} kind="check" size={26} amount={progress(at(3), 1.0, 0.3)} />
    </Stage>
  );
}
