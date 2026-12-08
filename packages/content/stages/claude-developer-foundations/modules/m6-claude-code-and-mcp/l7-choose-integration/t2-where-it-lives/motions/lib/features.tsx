import { Appear, Card, colors } from "./kit";

// 注文サポートに足したい機能。2 行 2 列。中心 (x, y)、幅 520、高さ 150。
export const FEATURES = [
  { x: 1000, y: 380, lines: ["運休情報の検索", "配送会社の公開サイト"] },
  { x: 1580, y: 380, lines: ["返品できるかの判断", "店の規則を使う"] },
  { x: 1000, y: 640, lines: ["注文台帳の照会", "複数のアプリが使う"] },
  { x: 1580, y: 640, lines: ["返品案内の書式", "毎回そろえる"] },
] as const;

export function FeatureCard({
  index,
  amount,
  ask = 0,
  mark = 0,
}: {
  index: number;
  amount: number;
  ask?: number;
  mark?: number;
}) {
  const f = FEATURES[index];
  return (
    <g>
      <Card x={f.x} y={f.y} w={520} h={150} lines={f.lines} amount={amount} />
      <Appear x={f.x} y={f.y} amount={ask}>
        <rect
          x={-274}
          y={-81}
          width={548}
          height={162}
          rx={22}
          fill="none"
          stroke={colors.accent}
          strokeWidth={4}
          strokeDasharray="12 10"
        />
      </Appear>
      <Appear x={f.x + 252} y={f.y - 58} amount={mark}>
        <text textAnchor="middle" fontSize={56} fontWeight={700} fill={colors.accent}>
          ?
        </text>
      </Appear>
    </g>
  );
}
