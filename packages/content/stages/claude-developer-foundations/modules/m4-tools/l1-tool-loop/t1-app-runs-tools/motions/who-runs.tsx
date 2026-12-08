// 文と動きの対応 (左にコード、右に図)
// 0 「応答を受け取るのは、アプリです。」呼び出しの札が Claude の席からアプリへ飛ぶ。
// 1 「アプリは、tool_use ブロックを探します。」1〜2 行目を明るくする。アプリが光る。
// 2 「見つけたら、name のツールを、アプリが実行します。」3 行目を明るくし getOrderStatus に青の下線。アプリから注文のデータへ矢印。
// 3 「実行するのは、Claude ではなく、アプリです。」Claude の席が薄くなり、アプリに「実行」の札。
// 4 「注文の状況が、アプリの手元に届きました。」アプリの上に結果の札 (出荷済み)。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, ClaudeDesk, Chip, colors, DataStack, Laptop, Slip } from "./lib/parts";
import { Appear, flight, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "for (const block of response.content) {",
  '  if (block.type === "tool_use") {',
  "    getOrderStatus(block.input);",
  "  }",
  "}",
];

export default function WhoRuns({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 2.6, 3.4, 3.2, 3.0]);
  const time = useSeconds();
  const fly = flight({ x: 1560, y: 250 }, { x: 1300, y: 590 }, progress(at(0), 0.6, 1.4), 60);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={380}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1, 2, 3, 4] },
          { at: beats[1].start, lines: [0, 1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [2] },
          { at: beats[4].start, lines: [2] },
        ]}
        underlines={[{ line: 2, text: "getOrderStatus", color: colors.app, from: beats[2].start }]}
      />
      <Appear x={1560} y={440} opacity={1 - progress(at(3), 0.2, 0.5) * 0.65}>
        <g transform="scale(0.45)">
          <ClaudeDesk time={time} />
        </g>
      </Appear>
      <Laptop
        x={1300}
        y={940}
        glow={Math.max(
          progress(at(1), 0.2, 0.3) * (1 - progress(at(2), 0, 0.2)),
          progress(at(3), 0.5, 0.3),
        )}
      />
      <DataStack x={1700} y={850} amount={progress(at(2), 0, 0.4)} />
      <g transform={`translate(${fly.x} ${fly.y})`} opacity={progress(at(0), 0.4, 0.3)}>
        <Slip
          x={0}
          y={0}
          width={300}
          rows={[{ text: "get_order_status", color: colors.app, weight: 600 }, { text: "A-1042" }]}
          fontSize={24}
          border={colors.accent}
        />
      </g>
      <Arrow
        from={{ x: 1480, y: 880 }}
        to={{ x: 1610, y: 880 }}
        color={colors.ink}
        draw={progress(at(2), 1.2, 0.5)}
      />
      <Chip
        x={1300}
        y={470}
        text="実行"
        color={colors.accent}
        solid
        amount={progress(at(3), 0.5, 0.4)}
      />
      <Slip
        x={1700}
        y={560}
        width={260}
        title="結果"
        rows={[{ text: "出荷済み", weight: 600 }]}
        fontSize={28}
        border={colors.app}
        amount={progress(at(4), 0.2, 0.4)}
      />
    </Stage>
  );
}
