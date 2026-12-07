import { Chip, colors, Fade, MONO, widthOf } from "./kit";

export const REC = { x: 140, y: 330, w: 960, h: 360 };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** 送信記録の札。moved が 1 のとき、受付 ID は区切りの後ろへ移っている。 */
export function Record({
  rows = [1, 1, 1],
  moved = 0,
  focus = 0,
}: {
  rows?: readonly number[];
  moved?: number;
  focus?: number;
}) {
  const { x, y, w, h } = REC;
  const rowY = [y + 110, y + 200, y + 290];
  // system の行の並び: 受付 ID (violet 200) と 指示 (blue 160)、区切りの線。
  const base = x + 330;
  const idX = lerp(base, base + 160 + 24, moved);
  const guideX = lerp(base + 200 + 10, base, moved);
  const flagAt = lerp(base + 200 + 10 + 160 + 8, base + 160 + 8, moved);
  const label = (text: string, i: number) => (
    <Fade amount={rows[i]}>
      <text
        x={x + 36}
        y={rowY[i] + 10}
        fontFamily={MONO}
        fontSize={28}
        fontWeight={600}
        fill={colors.ink}
      >
        {text}
      </text>
    </Fade>
  );
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={22}
        fill="white"
        stroke={colors.gray}
        strokeWidth={4}
      />
      <text x={x + 36} y={y + 52} fontSize={32} fontWeight={700} fill={colors.ink}>
        送信の記録
      </text>
      {label("cache_read_input_tokens", 0)}
      <Chip
        x={x + w - 90}
        y={rowY[0]}
        text="0"
        stroke={colors.red}
        color={colors.red}
        amount={rows[0]}
      />
      {label("cache_miss_reason.type", 1)}
      <Chip
        x={x + w - 60 - (widthOf("system_changed", 26) + 48) / 2}
        y={rowY[1]}
        text="system_changed"
        mono
        font={26}
        fill={colors.blue}
        color="white"
        stroke={colors.blue}
        amount={rows[1]}
      />
      {label("system", 2)}
      <Fade amount={rows[2]}>
        <rect x={guideX} y={rowY[2] - 36} width={160} height={72} rx={12} fill={colors.blue} />
        <text
          x={guideX + 80}
          y={rowY[2] + 12}
          textAnchor="middle"
          fontSize={30}
          fontWeight={600}
          fill="white"
        >
          指示
        </text>
        <rect x={idX} y={rowY[2] - 36} width={200} height={72} rx={12} fill={colors.violet} />
        <text
          x={idX + 100}
          y={rowY[2] + 12}
          textAnchor="middle"
          fontSize={30}
          fontWeight={600}
          fill="white"
        >
          受付 ID
        </text>
        <rect x={flagAt - 4} y={rowY[2] - 46} width={8} height={92} rx={4} fill={colors.ink} />
      </Fade>
      <rect
        x={x - 6}
        y={rowY[2] - 56}
        width={w + 12}
        height={112}
        rx={18}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={focus}
      />
    </g>
  );
}
