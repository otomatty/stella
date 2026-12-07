import { colors, Focus, MONO, StatusPill, widthOf } from "./parts";
import { GREEN } from "../../../../../../../../remotion/lib/kit";
import { Appear } from "./shared";

// 右の図の配置 (SVG の座標)。左のコードの枠は x=40..1016。
export const CARD = { x: 1080, y: 170, w: 770, h: 370 };
export const CONTENT_ROW = { y: 300 };
export const REASON_ROW = { y: 412 };
export const CHIP = { x: 1300, w: 520, h: 92 };
export const REASON_CHIP = { x: 1330, w: 270, h: 60 };
export const SCREEN_CARD = { x: 1080, y: 610, w: 770, h: 210 };
export const SCREEN_CHIP = { x: 1110, y: 660, w: 520, h: 92 };
export const SCREEN_PILL = { x: 1742, y: 706 };

/** 紫の札。返事の文字 (応答の content、画面に出す文字) を 2 行で見せる。 */
export function TextChip({
  x,
  y,
  w = CHIP.w,
  h = CHIP.h,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={colors.text} />
      {["返品は、注文履歴の画面から", "申し込めます。届いた日から"].map((line, row) => (
        <text
          key={line}
          x={x + w / 2}
          y={y + 38 + row * 32}
          textAnchor="middle"
          fontSize={24}
          fontWeight={600}
          fill="white"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

export function SmallTag({
  x,
  y,
  text,
  fill = "white",
  color = colors.ink,
  amount = 1,
  stroke = colors.gray,
}: {
  x: number;
  y: number;
  text: string;
  fill?: string;
  color?: string;
  amount?: number;
  stroke?: string;
}) {
  const width = widthOf(text, 24) + 32;
  return (
    <Appear x={x} y={y} amount={amount}>
      <rect
        x={-width / 2}
        y={-20}
        width={width}
        height={40}
        rx={10}
        fill={fill}
        stroke={stroke}
        strokeWidth={3}
      />
      <text y={8} textAnchor="middle" fontSize={24} fill={color}>
        {text}
      </text>
    </Appear>
  );
}

/** 応答の札。content の行と stop_reason の行を、出す順に足す。 */
export function ResponseCard({
  amount,
  content,
  reasonKey,
  reasonValue,
  reasonDim = 0,
  reasonFocus = 0,
  contentFocus = 0,
  header = 0,
}: {
  amount: number;
  content: number;
  reasonKey: number;
  reasonValue: number;
  reasonDim?: number;
  reasonFocus?: number;
  contentFocus?: number;
  header?: number;
}) {
  const contentY = CONTENT_ROW.y;
  const reasonY = REASON_ROW.y;
  return (
    <Appear x={CARD.x + CARD.w / 2} y={CARD.y + CARD.h / 2} amount={amount}>
      <g transform={`translate(${-(CARD.x + CARD.w / 2)} ${-(CARD.y + CARD.h / 2)})`}>
        <rect
          x={CARD.x}
          y={CARD.y}
          width={CARD.w}
          height={CARD.h}
          rx={22}
          fill="white"
          stroke={colors.gray}
          strokeWidth={5}
        />
        <text
          x={CARD.x + 30}
          y={CARD.y + 50}
          fontFamily={MONO}
          fontSize={30}
          fontWeight={600}
          fill={colors.ink}
        >
          response
        </text>
        <SmallTag
          x={CARD.x + CARD.w - 150}
          y={CARD.y + 40}
          text="途中で切れた応答"
          fill="white"
          color={colors.accent}
          stroke={colors.accent}
          amount={header}
        />
        <Appear x={CARD.x + 30} y={contentY} amount={content}>
          <text fontFamily={MONO} fontSize={28} fill={colors.ink} dominantBaseline="central">
            content
          </text>
        </Appear>
        <Appear x={CHIP.x + CHIP.w / 2} y={contentY} amount={content}>
          <g transform={`translate(${-(CHIP.x + CHIP.w / 2)} ${-contentY})`}>
            <TextChip x={CHIP.x} y={contentY - CHIP.h / 2} />
            <Focus
              x={CHIP.x}
              y={contentY - CHIP.h / 2}
              width={CHIP.w}
              height={CHIP.h}
              amount={contentFocus}
            />
          </g>
        </Appear>
        <g opacity={1 - 0.55 * reasonDim}>
          <Appear x={CARD.x + 30} y={reasonY} amount={reasonKey}>
            <text
              fontFamily={MONO}
              fontSize={28}
              fill={colors.reason}
              fontWeight={600}
              dominantBaseline="central"
            >
              stop_reason
            </text>
          </Appear>
          <rect
            x={REASON_CHIP.x}
            y={reasonY - REASON_CHIP.h / 2}
            width={REASON_CHIP.w}
            height={REASON_CHIP.h}
            rx={12}
            fill="none"
            stroke={colors.gray}
            strokeWidth={3}
            strokeDasharray="8 8"
            opacity={reasonKey * (1 - reasonValue)}
          />
          <Appear x={REASON_CHIP.x + REASON_CHIP.w / 2} y={reasonY} amount={reasonValue}>
            <rect
              x={-REASON_CHIP.w / 2}
              y={-REASON_CHIP.h / 2}
              width={REASON_CHIP.w}
              height={REASON_CHIP.h}
              rx={12}
              fill={colors.reason}
            />
            <text
              y={10}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={28}
              fontWeight={600}
              fill="white"
            >
              max_tokens
            </text>
          </Appear>
        </g>
        <Focus
          x={REASON_CHIP.x}
          y={reasonY - REASON_CHIP.h / 2}
          width={REASON_CHIP.w}
          height={REASON_CHIP.h}
          amount={reasonFocus}
          radius={16}
        />
      </g>
    </Appear>
  );
}

/** 画面の札。紫の札 (画面に出す文字) と、状態の札。 */
export function ScreenCard({
  amount,
  chip,
  done,
  cut,
  focus = 0,
}: {
  amount: number;
  chip: number;
  done: number;
  cut: number;
  focus?: number;
}) {
  return (
    <Appear
      x={SCREEN_CARD.x + SCREEN_CARD.w / 2}
      y={SCREEN_CARD.y + SCREEN_CARD.h / 2}
      amount={amount}
    >
      <g
        transform={`translate(${-(SCREEN_CARD.x + SCREEN_CARD.w / 2)} ${-(SCREEN_CARD.y + SCREEN_CARD.h / 2)})`}
      >
        <rect
          x={SCREEN_CARD.x}
          y={SCREEN_CARD.y}
          width={SCREEN_CARD.w}
          height={SCREEN_CARD.h}
          rx={22}
          fill="white"
          stroke={colors.gray}
          strokeWidth={5}
        />
        <text x={SCREEN_CARD.x + 30} y={SCREEN_CARD.y + 38} fontSize={26} fill={colors.ink}>
          画面
        </text>
        <g opacity={chip}>
          <TextChip x={SCREEN_CHIP.x} y={SCREEN_CHIP.y} />
        </g>
        <StatusPill
          text="完了"
          fill={GREEN}
          mark="check"
          x={SCREEN_PILL.x}
          y={SCREEN_PILL.y}
          amount={done}
          opacity={1 - cut}
          focus={focus * (1 - cut)}
        />
        <StatusPill
          text="途中まで"
          fill={colors.accent}
          x={SCREEN_PILL.x}
          y={SCREEN_PILL.y}
          amount={cut}
          focus={focus * cut}
        />
      </g>
    </Appear>
  );
}
