import { colors, Focus, Tile } from "./parts";
import { Appear } from "./shared";

// 右の図の配置 (SVG の座標)。左のコードの枠は x=40..1016。
export const FIXED = { x: 1250, w: 340, h: 110 };
export const VARY = { x: 1565, w: 190, h: 110 };

/** リクエスト 1 つ。青の「規則」(毎回同じ前半) と紫の「質問」(毎回変わる後ろ)。y は行の中心。 */
export function RequestRow({
  y,
  fixed = 1,
  vary = 1,
  question = "質問",
  fixedFocus = 0,
  varyFocus = 0,
  frame = 0,
  bar = 0,
  barLabel = false,
}: {
  y: number;
  fixed?: number;
  vary?: number;
  question?: string;
  fixedFocus?: number;
  varyFocus?: number;
  frame?: number;
  bar?: number;
  barLabel?: boolean;
}) {
  return (
    <g>
      <Tile
        x={FIXED.x}
        y={y}
        w={FIXED.w}
        h={FIXED.h}
        fill={colors.fixed}
        lines={["規則"]}
        font={32}
        amount={fixed}
        focus={fixedFocus}
      />
      <Tile
        x={VARY.x}
        y={y}
        w={VARY.w}
        h={VARY.h}
        fill={colors.varying}
        lines={[question]}
        font={28}
        amount={vary}
        focus={varyFocus}
      />
      <Focus
        x={FIXED.x - FIXED.w / 2}
        y={y - FIXED.h / 2}
        width={FIXED.w}
        height={FIXED.h}
        amount={frame}
        radius={20}
        dashed
      />
      <g opacity={bar}>
        <rect x={1439} y={y - 70} width={8} height={140} rx={4} fill={colors.accent} />
        {barLabel ? (
          <text
            x={1443}
            y={y + 112}
            textAnchor="middle"
            fontFamily='"JetBrains Mono", monospace'
            fontSize={26}
            fontWeight={600}
            fill={colors.accent}
          >
            cache_control
          </text>
        ) : null}
      </g>
    </g>
  );
}

/** 期限の棒。left が 1 で満タン。 */
export function ExpiryBar({
  x,
  y,
  w,
  left,
  amount,
  focus = 0,
}: {
  x: number;
  y: number;
  w: number;
  left: number;
  amount: number;
  focus?: number;
}) {
  return (
    <Appear x={0} y={0} amount={amount}>
      <rect x={x} y={y} width={w} height={44} rx={22} fill={colors.gray} />
      <rect x={x} y={y} width={Math.max(0, w * left)} height={44} rx={22} fill={colors.muted} />
      <text x={x} y={y - 18} fontSize={28} fontWeight={600} fill={colors.ink}>
        キャッシュの期限 5 分
      </text>
      <Focus x={x} y={y} width={w} height={44} amount={focus} radius={28} />
    </Appear>
  );
}
