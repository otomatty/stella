import { Appear, colors, Focus, MONO } from "./kit";

export const TRAY = { x: 1090, y: 560, h: 110 };

/**
 * 出力のトークンの枠 (max_tokens)。左から thinking の青い帯、text の紫の帯が並ぶ。
 * limit は枠の幅、think / text は帯の幅。枠からはみ出した分は描かない。
 */
export function Tray({
  limit,
  think,
  text,
  amount = 1,
  cut = 0,
  textAmount = 1,
  limitAmount = 1,
  focusLimit = 0,
  y = TRAY.y,
}: {
  limit: number;
  think: number;
  text: number;
  amount?: number;
  cut?: number;
  textAmount?: number;
  limitAmount?: number;
  focusLimit?: number;
  y?: number;
}) {
  const x = TRAY.x;
  const room = Math.max(0, limit - think);
  const shown = Math.min(text, room);
  return (
    <g>
      <Appear x={x} y={y} amount={amount}>
        <rect width={think} height={TRAY.h} rx={8} fill={colors.think} />
        <text
          x={think / 2}
          y={TRAY.h / 2 + 9}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={26}
          fontWeight={600}
          fill="white"
        >
          thinking
        </text>
      </Appear>
      <Appear x={x + think} y={y} amount={textAmount}>
        <rect width={shown} height={TRAY.h} rx={8} fill={colors.answer} />
        {shown > 90 ? (
          <text
            x={shown / 2}
            y={TRAY.h / 2 + 9}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={26}
            fontWeight={600}
            fill="white"
          >
            text
          </text>
        ) : null}
      </Appear>
      <g opacity={limitAmount}>
        <rect
          x={x - 6}
          y={y - 24}
          width={limit + 12}
          height={TRAY.h + 48}
          rx={14}
          fill="none"
          stroke={colors.ink}
          strokeWidth={5}
        />
        <text x={x} y={y - 42} fontFamily={MONO} fontSize={28} fontWeight={600} fill={colors.ink}>
          max_tokens
        </text>
      </g>
      <Focus
        x={x - 6}
        y={y - 24}
        width={limit + 12}
        height={TRAY.h + 48}
        amount={focusLimit}
        radius={18}
      />
      <g opacity={cut}>
        <rect
          x={x + limit - 22}
          y={y - 4}
          width={14}
          height={TRAY.h + 8}
          rx={7}
          fill={colors.accent}
        />
      </g>
    </g>
  );
}
