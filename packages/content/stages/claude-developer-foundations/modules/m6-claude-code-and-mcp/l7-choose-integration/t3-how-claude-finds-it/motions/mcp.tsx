// 文と動きの対応 (左に tools/list の応答、右にクライアントとサーバー。青 = MCP サーバー)
// 0 「共有の在庫検索は、MCP サーバーが持っています。」右に青の札「MCP サーバー」とその中の「在庫検索」が出る。
// 1 「MCP クライアントは、ツールの一覧を求めます。」灰の札「MCP クライアント」が出て、サーバーへ矢印と「tools/list」の字。
// 2 「サーバーは、使えるツールの一覧を返します。」サーバーからクライアントへ矢印。コードの枠が出る。
// 3 「一覧には、名前と説明と、入力の形があります。」3〜5 行目を明るくする。
// 4 「クライアントは、この一覧からツールを見つけます。」クライアントの下に札「使えるツール」が出る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  Card,
  colors,
  Label,
  progress,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";

const LINES = [
  "{",
  '  "tools": [{',
  '    "name": "search_stock",',
  '    "description": "在庫を検索する",',
  '    "inputSchema": {"type": "object"}',
  "  }]",
  "}",
];

export default function Mcp({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  return (
    <Stage>
      <Appear amount={progress(at(2), 0, 0.5)}>
        <CodePane
          lines={LINES}
          x={40}
          y={380}
          width={976}
          time={time}
          lit={[{ at: beats[3].start, lines: [2, 3, 4] }]}
        />
      </Appear>
      <Card
        x={1230}
        y={300}
        w={300}
        h={110}
        lines={["MCP", "クライアント"]}
        font={28}
        stroke={colors.other}
        amount={progress(at(1), 0, 0.4)}
      />
      <Card
        x={1730}
        y={300}
        w={300}
        h={110}
        lines={["MCP サーバー", "在庫検索"]}
        font={28}
        stroke={colors.mcp}
        amount={progress(at(0), 0, 0.45)}
      />
      <Arrow
        x1={1400}
        y1={280}
        x2={1560}
        y2={280}
        amount={progress(at(1), 0.3, 0.4)}
        color={colors.mcp}
      />
      <Label
        x={1480}
        y={240}
        text="tools/list"
        font={26}
        color={colors.mcp}
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Arrow
        x1={1560}
        y1={340}
        x2={1400}
        y2={340}
        amount={progress(at(2), 0, 0.4)}
        color={colors.mcp}
      />
      <Label
        x={1480}
        y={395}
        text="一覧"
        font={26}
        color={colors.mcp}
        amount={progress(at(2), 0, 0.4)}
      />
      <Arrow
        x1={1230}
        y1={365}
        x2={1230}
        y2={560}
        amount={progress(at(4), 0, 0.4)}
        color={colors.mcp}
      />
      <Card
        x={1230}
        y={640}
        w={380}
        h={110}
        lines={["使えるツール", "search_stock"]}
        font={28}
        stroke={colors.mcp}
        amount={progress(at(4), 0.3, 0.4)}
      />
    </Stage>
  );
}
