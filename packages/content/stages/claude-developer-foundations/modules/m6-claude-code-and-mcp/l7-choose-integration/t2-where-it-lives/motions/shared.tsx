// 文と動きの対応 (左に .mcp.json、右に三つのアプリ・MCP サーバー・台帳。紫 = アプリ、灰 = 別の担当者)
// 0 「注文台帳は、倉庫のアプリや店舗のアプリも読みます。」アプリの札が 3 枚と台帳の札が出る。コードの枠も出る。
// 1 「いまは、アプリごとに、台帳への接続を作っています。」アプリから台帳へ矢印が 3 本。
// 2 「台帳の接続が変わると、三つのアプリを直すことになります。」3 本の矢印をピンクの枠で囲む。
// 3 「そこで、台帳への接続を MCP サーバー一つにまとめます。」矢印が消え、灰の「MCP サーバー」が出て、アプリ → サーバー → 台帳の矢印が出る。
// 4 「各アプリは、.mcp.json にそのサーバーを書きます。」コードの 2 行目以降を明るくする。
// 5 「接続を直す場所は、MCP サーバーの一か所です。」サーバーの札をピンクの枠で囲む。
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
const APPS = [
  { x: 1240, lines: ["注文サポート"] },
  { x: 1480, lines: ["倉庫アプリ"] },
  { x: 1720, lines: ["店舗アプリ"] },
];

export default function Shared({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const direct = progress(at(1), 0, 0.5) * (1 - progress(at(3), 0, 0.3));
  const viaServer = progress(at(3), 0.3, 0.5);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[4].start, lines: [1, 2, 3, 4] },
          { at: beats[5].start, lines: [] },
        ]}
      />
      {APPS.map((app, i) => (
        <Card
          key={app.x}
          x={app.x}
          y={270}
          w={220}
          h={90}
          lines={app.lines}
          font={26}
          stroke={colors.skill}
          amount={progress(at(0), i * 0.3, 0.4)}
        />
      ))}
      <Card
        x={1480}
        y={850}
        w={420}
        h={100}
        lines={["注文台帳"]}
        fill={colors.gray}
        amount={progress(at(0), 0.9, 0.4)}
      />
      {APPS.map((app, i) => (
        <g key={app.x} opacity={direct}>
          <Arrow
            x1={app.x}
            y1={325}
            x2={1480 + (i - 1) * 130}
            y2={795}
            amount={1}
            color={colors.other}
          />
        </g>
      ))}
      <rect
        x={1150}
        y={420}
        width={660}
        height={300}
        rx={24}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.2))}
      />
      <Card
        x={1480}
        y={570}
        w={460}
        h={110}
        lines={["MCP サーバー"]}
        stroke={colors.other}
        amount={viaServer}
      />
      <g opacity={viaServer}>
        {APPS.map((app) => (
          <Arrow
            key={app.x}
            x1={app.x}
            y1={325}
            x2={1480 + (app.x - 1480) * 0.35}
            y2={510}
            amount={1}
            color={colors.other}
          />
        ))}
        <Arrow x1={1480} y1={627} x2={1480} y2={795} amount={1} color={colors.other} />
      </g>
      <Focus x={1480} y={570} w={460} h={110} amount={progress(at(5), 0, 0.3)} />
    </Stage>
  );
}
