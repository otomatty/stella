// 文と動きの対応 (左にロボット、中央に機能の札 3 枚、右に疑問の枠)
// 0 「注文サポートには、注文番号の照会ツールがあります。」ロボットと灰の札「注文番号の照会」が出る。
// 1 「月に一度の返品集計は、Skill の手順です。」紫の札が出る。
// 2 「共有の在庫検索は、MCP サーバーのツールです。」青の札が出る。
// 3 「必要なときに、Claude に正しく使ってほしいと思います。」札からロボットへ矢印が伸びる。
// 4 「Claude は、何を手がかりに見つけるのでしょうか。」右に破線の枠と ? が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Arrow, Ask, Card, colors, progress, Robot, Stage, useBeats } from "./lib/kit";

const ROWS = [
  { y: 340, lines: ["注文番号の照会", "アプリのツール"], color: colors.other },
  { y: 560, lines: ["月に一度の返品集計", "Skill の手順"], color: colors.skill },
  { y: 780, lines: ["共有の在庫検索", "MCP サーバーのツール"], color: colors.mcp },
];

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Robot x={330} y={560} size={440} amount={progress(at(0), 0, 0.5)} />
      <Appear amount={progress(at(0), 0.2, 0.4)}>
        <text
          x={330}
          y={820}
          textAnchor="middle"
          fontSize={32}
          fontWeight={600}
          fill={colors.muted}
        >
          Claude
        </text>
      </Appear>
      {ROWS.map((row, i) => (
        <g key={row.y}>
          <Card
            x={1060}
            y={row.y}
            w={600}
            h={150}
            lines={row.lines}
            stroke={row.color}
            amount={progress(at(i), i === 0 ? 0.5 : 0, 0.45)}
          />
          <Arrow
            x1={730}
            y1={row.y}
            x2={580}
            y2={520 + (i - 1) * 60}
            amount={progress(at(3), i * 0.15, 0.5)}
            color={row.color}
          />
          <Ask
            x={1680}
            y={row.y}
            w={340}
            h={150}
            amount={progress(at(4), i * 0.15, 0.4)}
            mark={progress(at(4), 0.3 + i * 0.15, 0.4)}
          />
        </g>
      ))}
    </Stage>
  );
}
