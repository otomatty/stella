// 文と動きの対応 (左に .mcp.json、右に図)
// 0 「配送状況は、MCP サーバーにつなぎます。」コードの枠が出る。青の「MCP サーバー」と灰の「注文台帳」が出る。
// 1 「接続の設定は、mcpServers の下に書きます。」2 行目を明るくし mcpServers に青の下線。
// 2 「type は http、url はサーバーの宛先です。」5・6 行目を明るくする。
// 3 「Claude は、このサーバーを通して、最新の配送状況を取ります。」Claude の札が出て、矢印が Claude → サーバー → 台帳。
// 4 「返品の手順は、これまでどおり Skill に残します。」紫の「Skill」が出て Claude から矢印。
// 5 「これで、手順と最新の配送状況が、どちらも使えます。」Claude の札をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Card, colors, Focus, progress, Stage, useBeats, useSeconds } from "./lib/kit";

const LINES = [
  "{",
  '  "mcpServers": {',
  '    "orders": {',
  '      "type": "http",',
  '      "url": "https://example.com/mcp"',
  "    }",
  "  }",
  "}",
];

export default function Fix({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [3, 4] },
          { at: beats[3].start, lines: [] },
        ]}
        underlines={[
          {
            line: 1,
            text: "mcpServers",
            color: colors.mcp,
            from: beats[1].start,
            to: beats[2].start,
          },
        ]}
      />
      <Card
        x={1480}
        y={330}
        w={340}
        h={110}
        lines={["Claude"]}
        fill={colors.gray}
        amount={progress(at(3), 0, 0.4)}
      />
      <Card
        x={1280}
        y={620}
        w={340}
        h={150}
        lines={["Skill", "返品の手順"]}
        stroke={colors.skill}
        amount={progress(at(4), 0, 0.4)}
      />
      <Card
        x={1700}
        y={620}
        w={340}
        h={150}
        lines={["MCP サーバー", "orders"]}
        stroke={colors.mcp}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Card
        x={1700}
        y={850}
        w={340}
        h={100}
        lines={["注文台帳"]}
        fill={colors.gray}
        amount={progress(at(0), 0.5, 0.4)}
      />
      <Arrow
        x1={1560}
        y1={385}
        x2={1660}
        y2={545}
        amount={progress(at(3), 0.3, 0.4)}
        color={colors.mcp}
      />
      <Arrow
        x1={1700}
        y1={695}
        x2={1700}
        y2={795}
        amount={progress(at(3), 0.6, 0.35)}
        color={colors.mcp}
      />
      <Arrow
        x1={1400}
        y1={385}
        x2={1320}
        y2={545}
        amount={progress(at(4), 0.3, 0.4)}
        color={colors.skill}
      />
      <Focus x={1480} y={330} w={340} h={110} amount={progress(at(5), 0, 0.3)} />
    </Stage>
  );
}
