// 文と動きの対応 (左にコード、右に往復の図)
// 0 「web_search は、Anthropic の側で実行されます。」2 行目を明るくする。アプリから Anthropic の箱へ矢印。箱に「実行」の札。
// 1 「呼び出しと結果は、同じ応答の中に入っています。」2・3 行目を明るくする。箱からアプリへ戻る矢印と、2 行の札。
// 2 「結果を返す処理は、要りません。」4 行目。アプリの上に点線の tool_result の札と✕。
// 3 「アプリで実行するツールは、これまでどおり結果を返します。」アプリの get_order_status から、tool_result の矢印で Claude へ (Anthropic の箱には向けない)。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, colors, Cross, Laptop, Slip } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  '"content": [',
  '  { "type": "server_tool_use", "name": "web_search" },',
  '  { "type": "web_search_tool_result", ... },',
  '  { "type": "text", "text": "…" },',
  "]",
];

export default function RunServer({ beats }: MotionProps) {
  const at = useBeats(beats, [3.2, 3.6, 3.0, 4.0]);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={380}
        width={1000}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [1, 2] },
          { at: beats[2].start, lines: [0, 1, 2, 3, 4] },
          { at: beats[3].start, lines: [0, 1, 2, 3, 4] },
        ]}
        underlines={[
          { line: 1, text: "server_tool_use", color: colors.claude, from: beats[0].start },
          { line: 2, text: "web_search_tool_result", color: colors.claude, from: beats[1].start },
        ]}
      />
      <Laptop x={1330} y={900} s={0.8} />
      <Appear x={1690} y={300} amount={progress(at(0), 0, 0.4)}>
        <rect
          x={-190}
          y={-110}
          width={380}
          height={220}
          rx={26}
          fill="white"
          stroke={colors.claude}
          strokeWidth={6}
        />
        <text y={-56} textAnchor="middle" fontSize={34} fontWeight={700} fill={colors.claude}>
          Anthropic
        </text>
      </Appear>
      <Chip
        x={1690}
        y={340}
        text="web_search 実行"
        color={colors.claude}
        solid
        font={30}
        amount={progress(at(0), 1.4, 0.4)}
      />
      <Arrow
        from={{ x: 1380, y: 740 }}
        to={{ x: 1560, y: 430 }}
        color={colors.ink}
        draw={progress(at(0), 0.4, 0.8)}
      />
      <Slip
        x={1690}
        y={580}
        width={390}
        title="応答"
        rows={[{ text: "server_tool_use" }, { text: "web_search_tool_result" }]}
        fontSize={24}
        border={colors.claude}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Arrow
        from={{ x: 1560, y: 680 }}
        to={{ x: 1440, y: 770 }}
        color={colors.claude}
        draw={progress(at(1), 1.0, 0.6)}
      />
      <Slip
        x={1180}
        y={470}
        width={260}
        rows={[{ text: "tool_result" }]}
        fontSize={26}
        dashed
        amount={progress(at(2), 0.2, 0.4)}
        opacity={0.8}
      />
      <Cross x={1180} y={590} amount={progress(at(2), 0.8, 0.3)} />
      <Chip
        x={1000}
        y={860}
        text="get_order_status"
        color={colors.app}
        font={26}
        mono
        amount={progress(at(3), 0, 0.4)}
      />
      <Chip
        x={1780}
        y={860}
        text="Claude"
        color={colors.claude}
        solid
        font={30}
        amount={progress(at(3), 0.3, 0.4)}
      />
      <Arrow
        from={{ x: 1490, y: 860 }}
        to={{ x: 1680, y: 860 }}
        color={colors.app}
        draw={progress(at(3), 0.8, 0.6)}
      />
      <Chip
        x={1590}
        y={920}
        text="tool_result"
        color={colors.app}
        font={24}
        mono
        amount={progress(at(3), 1.2, 0.4)}
      />
    </Stage>
  );
}
