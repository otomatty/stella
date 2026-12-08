import { colors, MONO } from "./parts";
import { Appear } from "./shared";

export const SLOT_Y = [650, 728, 806, 884];
export const stackTexts = ["依頼: O-42 を調べて", "ツール: 記録を読む", "結果: 配送業者は分かった"];

/** 履歴の札。原点は中心。 */
export function StackCard({
  x,
  y,
  text,
  amount = 1,
  frame = 0,
  w = 360,
  tone = "gray",
}: {
  x: number;
  y: number;
  text: string;
  amount?: number;
  frame?: number;
  w?: number;
  tone?: "gray" | "new";
}) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect
        x={-w / 2}
        y={-30}
        width={w}
        height={60}
        rx={12}
        fill={tone === "new" ? "white" : colors.gray}
        stroke={tone === "new" ? colors.accent : "none"}
        strokeWidth={4}
      />
      <text y={9} textAnchor="middle" fontSize={24} fontWeight={600} fill={colors.ink}>
        {text}
      </text>
      <rect
        x={-w / 2 - 8}
        y={-38}
        width={w + 16}
        height={76}
        rx={16}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={frame}
      />
    </Appear>
  );
}

/** セッションの枠 (履歴の札を入れる)。ID の札が右上に付く。 */
export function SessionFrame({
  amount = 1,
  tag = 0,
  labelAmount = 1,
  glow = 0,
  id = "s42",
}: {
  amount?: number;
  tag?: number;
  labelAmount?: number;
  glow?: number;
  id?: string;
}) {
  return (
    <g>
      <Appear x={1300} y={735} amount={amount}>
        <rect
          x={-210}
          y={-195}
          width={420}
          height={390}
          rx={24}
          fill="none"
          stroke={colors.claude}
          strokeWidth={5}
        />
        <rect
          x={-210}
          y={-195}
          width={420}
          height={390}
          rx={24}
          fill="none"
          stroke={colors.accent}
          strokeWidth={6}
          strokeDasharray="14 10"
          opacity={glow}
        />
        <text
          x={-182}
          y={-143}
          fontSize={30}
          fontWeight={700}
          fill={colors.claude}
          opacity={labelAmount}
        >
          セッション
        </text>
      </Appear>
      <Appear x={1440} y={592} amount={tag}>
        <rect x={-46} y={-26} width={92} height={52} rx={12} fill={colors.app} />
        <text
          y={10}
          textAnchor="middle"
          fontFamily={MONO}
          fontSize={28}
          fontWeight={700}
          fill="white"
        >
          {id}
        </text>
      </Appear>
    </g>
  );
}

/** セッションの一覧の行。原点は中心。 */
export function SessionRow({
  x,
  y,
  w = 640,
  id,
  title,
  note,
  noteColor = colors.muted,
  amount = 1,
  frame = 0,
  opacity = 1,
}: {
  x: number;
  y: number;
  w?: number;
  id: string;
  title: string;
  note?: string;
  noteColor?: string;
  amount?: number;
  frame?: number;
  opacity?: number;
}) {
  return (
    <Appear x={x} y={y} amount={amount} opacity={opacity}>
      <rect x={-w / 2} y={-58} width={w} height={116} rx={16} fill={colors.gray} />
      <rect x={-w / 2 + 22} y={-28} width={92} height={56} rx={12} fill={colors.claude} />
      <text
        x={-w / 2 + 68}
        y={10}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={30}
        fontWeight={700}
        fill="white"
      >
        {id}
      </text>
      <text x={-w / 2 + 136} y={note ? -4 : 10} fontSize={30} fontWeight={600} fill={colors.ink}>
        {title}
      </text>
      {note ? (
        <text
          x={-w / 2 + 136}
          y={38}
          fontFamily={MONO}
          fontSize={24}
          fontWeight={600}
          fill={noteColor}
        >
          {note}
        </text>
      ) : null}
      <rect
        x={-w / 2 - 8}
        y={-66}
        width={w + 16}
        height={132}
        rx={22}
        fill="none"
        stroke={colors.accent}
        strokeWidth={5}
        opacity={frame}
      />
    </Appear>
  );
}
