import { Appear, Claude, colors } from "./kit";

export const ROWS = [330, 560, 790] as const;
export const ITEM_X = 130;
export const ITEM_W = 560;
export const ITEM_H = 160;
export const USER_X = 1450;

const ICON_LINES = [0, 1, 2];

/** 「いまあるもの」の札。原点は札の左上。 */
export function ItemCard({
  y,
  label,
  kind,
  amount,
  focus = 0,
}: {
  y: number;
  label: string;
  kind: "table" | "booklet" | "letter";
  amount: number;
  focus?: number;
}) {
  return (
    <Appear x={ITEM_X} y={y - ITEM_H / 2} amount={amount}>
      <rect width={ITEM_W} height={ITEM_H} rx={20} fill={colors.soft} />
      <rect
        x={-6}
        y={-6}
        width={ITEM_W + 12}
        height={ITEM_H + 12}
        rx={24}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={focus}
      />
      <g transform="translate(40 30)">
        <rect width={100} height={100} rx={10} fill="white" stroke={colors.gray} strokeWidth={4} />
        {kind === "booklet" ? (
          <rect x={0} y={0} width={16} height={100} rx={6} fill={colors.muted} />
        ) : null}
        {kind === "table" ? (
          <g stroke={colors.muted} strokeWidth={4}>
            <line x1={0} y1={34} x2={100} y2={34} />
            <line x1={0} y1={68} x2={100} y2={68} />
            <line x1={50} y1={0} x2={50} y2={100} />
          </g>
        ) : (
          <g>
            {ICON_LINES.map((n) => (
              <rect
                key={n}
                x={kind === "booklet" ? 32 : 18}
                y={22 + n * 26}
                width={kind === "booklet" ? 52 : 64}
                height={8}
                rx={4}
                fill={colors.muted}
              />
            ))}
          </g>
        )}
      </g>
      <text x={180} y={ITEM_H / 2 + 11} fontSize={34} fontWeight={600} fill={colors.ink}>
        {label}
      </text>
    </Appear>
  );
}

/** 使う側。原点は絵の中心。Claude・アプリの画面・担当者の 3 種類。 */
export function UserNode({
  y,
  kind,
  label,
  amount,
}: {
  y: number;
  kind: "claude" | "app" | "person";
  label: string;
  amount: number;
}) {
  return (
    <Appear x={USER_X} y={y} amount={amount}>
      <g transform="translate(-130 0)">
        {kind === "claude" ? <Claude size={190} /> : null}
        {kind === "app" ? (
          <g>
            <rect x={-80} y={-62} width={160} height={124} rx={14} fill={colors.muted} />
            <rect x={-66} y={-34} width={132} height={82} rx={6} fill="white" />
            <circle cx={-62} cy={-48} r={5} fill="white" />
            <circle cx={-46} cy={-48} r={5} fill="white" />
            <circle cx={-30} cy={-48} r={5} fill="white" />
          </g>
        ) : null}
        {kind === "person" ? (
          <g>
            <circle cy={-38} r={30} fill="#E8B796" />
            <path d="M -46 56 Q -46 4 0 4 Q 46 4 46 56 Z" fill={colors.muted} />
            <path d="M -30 -52 Q 0 -86 30 -52 Q 12 -62 -30 -52 Z" fill={colors.ink} />
          </g>
        ) : null}
      </g>
      <text x={-10} y={11} fontSize={36} fontWeight={600} fill={colors.ink}>
        {label}
      </text>
    </Appear>
  );
}

/** 疑問の印。原点は円の中心。 */
export function QuestionMark({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={28} fill="white" stroke={colors.accent} strokeWidth={5} />
      <text y={12} textAnchor="middle" fontSize={36} fontWeight={700} fill={colors.accent}>
        ?
      </text>
    </Appear>
  );
}
