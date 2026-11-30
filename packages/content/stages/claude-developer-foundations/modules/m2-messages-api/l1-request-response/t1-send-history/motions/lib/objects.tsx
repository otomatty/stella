import { useId } from "react";
import { Img } from "remotion";
import { GREEN, RED } from "../../../../../../../../remotion/lib/kit";
import customer from "../../assets/art/customer.png";
import robot from "../../assets/art/robot.png";

export const colors = {
  user: "#2563EB",
  assistant: "#8330C7",
  accent: "#E62F9A",
  gray: "#DDDDE2",
  ink: "#0E0E10",
};

export const messages = [
  { id: "question", role: "user", lines: ["注文した本が", "まだ届きません"] },
  { id: "ask-number", role: "assistant", lines: ["注文番号を", "教えてください"] },
  { id: "number", role: "user", lines: ["A-1024 です"] },
  { id: "delivery", role: "assistant", lines: ["明日お届けの", "予定です"] },
  { id: "address", role: "user", lines: ["届け先を", "変えられますか"] },
] as const;
export type Message = (typeof messages)[number];

export const CARD_HEIGHT = 84;
export const TABLE_Y = 780;

const ART_SIZE = 1024;
const customerScale = 1.04;
const CUSTOMER_SIZE = ART_SIZE * customerScale;
const customerX = 480 - ((164 + 859) / 2) * customerScale;
const customerY = 960 - 1023 * customerScale;

/** 元画像の白い画面の内側 (398, 540)〜(625, 964) を表示座標へ移す。 */
export const PHONE_SCREEN = {
  x: customerX + 398 * customerScale,
  y: customerY + 540 * customerScale,
  width: (625 - 398) * customerScale,
  height: (964 - 540) * customerScale,
};

const CHAT_TOP = 44;
const CHAT_BOTTOM = (725 - 540) * customerScale - 6;
const CHAT_GAP = 6;
const bubbleHeight = (message: Message) => (message.lines.length === 1 ? 40 : 64);
export const PHONE_REPLY = {
  x: PHONE_SCREEN.x + PHONE_SCREEN.width / 2,
  y: PHONE_SCREEN.y + CHAT_BOTTOM - bubbleHeight(messages[1]) / 2,
};

function Illustration({ src, x, y, size }: { src: string; x: number; y: number; size: number }) {
  return (
    <foreignObject x={x} y={y} width={size} height={size}>
      <Img src={src} alt="" style={{ display: "block", width: size, height: size }} />
    </foreignObject>
  );
}

export function cardWidth(message: Message) {
  return message.id === "number" ? 280 : 420;
}

/** 下端を天板に合わせる。複数枚を重ねるときも高さは変えない。 */
export function cardPosition(x: number, level = 0) {
  return { x, y: TABLE_Y - CARD_HEIGHT / 2 - level * CARD_HEIGHT };
}

/** 左の札と本文の領域を分け、長い文は同じ高さの中で2行にする。 */
export function MessageCard({
  message,
  width = cardWidth(message),
}: {
  message: Message;
  width?: number;
}) {
  const tagWidth = message.role === "user" ? 62 : 110;
  const textLeft = -width / 2 + 14 + tagWidth + 14;
  const textCenter = (textLeft + width / 2 - 14) / 2;
  return (
    <g>
      <rect
        x={-width / 2}
        y={-42}
        width={width}
        height={CARD_HEIGHT}
        rx={14}
        fill={colors[message.role]}
      />
      <rect x={-width / 2 + 14} y={-16} width={tagWidth} height={32} rx={8} fill="white" />
      <text
        x={-width / 2 + 14 + tagWidth / 2}
        y={7}
        textAnchor="middle"
        fill={colors[message.role]}
        fontSize={20}
        fontWeight={600}
      >
        {message.role}
      </text>
      {message.lines.map((line, row) => (
        <text
          key={line}
          x={textCenter}
          y={message.lines.length === 1 ? 10 : -7 + row * 32}
          textAnchor="middle"
          fill="white"
          fontSize={26}
          fontWeight={600}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

/** 画面内のチャットだけを描く。端から最低10px空け、画面の外へは出さない。 */
function PhoneChat({
  amounts,
  highlight = 0,
  draft = "",
  highlights = [],
  offset = 0,
}: {
  amounts: readonly number[];
  highlight?: number;
  draft?: string;
  highlights?: readonly number[];
  offset?: number;
}) {
  const bubbleWidth = PHONE_SCREEN.width - 28;
  const clipId = useId();
  const visibleMessages = messages.slice(0, amounts.length);
  const inputY = (855 - 540) * customerScale + 24;
  return (
    <svg
      x={PHONE_SCREEN.x}
      y={PHONE_SCREEN.y}
      width={PHONE_SCREEN.width}
      height={PHONE_SCREEN.height}
      overflow="hidden"
    >
      <defs>
        {/* 見出しの下から元画像 y=725 まで。指のある y=731〜849 には描かない。 */}
        <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
          <rect
            x={10}
            y={CHAT_TOP}
            width={PHONE_SCREEN.width - 20}
            height={CHAT_BOTTOM - CHAT_TOP}
          />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {visibleMessages.map((message, i) => {
          const height = bubbleHeight(message);
          const amount = amounts[i];
          const scroll = visibleMessages
            .slice(i + 1)
            .reduce(
              (sum, next, index) => sum + (bubbleHeight(next) + CHAT_GAP) * amounts[i + index + 1],
              0,
            );
          const y = CHAT_BOTTOM - height / 2 - scroll + (height + CHAT_GAP) * (1 - amount) + offset;
          return (
            <g
              key={message.id}
              transform={`translate(${PHONE_SCREEN.width / 2 + (message.role === "user" ? 4 : 0)} ${y}) scale(${0.94 + 0.06 * amount})`}
              opacity={amount}
            >
              <rect
                x={-bubbleWidth / 2}
                y={-height / 2}
                width={bubbleWidth}
                height={height}
                rx={14}
                fill={colors[message.role]}
              />
              {message.lines.map((line, row) => (
                <text
                  key={line}
                  y={message.lines.length === 1 ? 8 : -4 + row * 26}
                  textAnchor="middle"
                  fontSize={22}
                  fontWeight={600}
                  fill="white"
                >
                  {line}
                </text>
              ))}
              <rect
                x={-bubbleWidth / 2 + 12}
                y={height / 2 - 5}
                width={bubbleWidth - 24}
                height={3}
                rx={2}
                fill={colors.accent}
                opacity={highlights[i] ?? (message.id === "number" ? highlight : 0)}
              />
            </g>
          );
        })}
      </g>
      <text
        x={PHONE_SCREEN.width / 2}
        y={30}
        textAnchor="middle"
        fill={colors.ink}
        fontSize={22}
        fontWeight={600}
      >
        注文サポート
      </text>
      <rect x={14} y={inputY} width={PHONE_SCREEN.width - 28} height={60} rx={16} fill="#F1F1F4" />
      {[draft.slice(0, 9), draft.slice(9)].map((line, row) => (
        <text
          key={row === 0 ? "first" : "second"}
          x={26}
          y={inputY + 25 + row * 24}
          fill={colors.ink}
          fontSize={20}
        >
          {line}
        </text>
      ))}
    </svg>
  );
}

/** 1.04倍で体の中心 x=480、シャツの下端 y=960。頭頂は 960+(128-1023)×1.04=29.2。 */
export function Learner({
  amounts,
  highlight = 0,
  draft = "",
  highlights,
  offset,
}: {
  amounts: readonly number[];
  highlight?: number;
  draft?: string;
  highlights?: readonly number[];
  offset?: number;
}) {
  return (
    <g>
      <Illustration src={customer} x={customerX} y={customerY} size={CUSTOMER_SIZE} />
      <PhoneChat
        amounts={amounts}
        highlight={highlight}
        draft={draft}
        highlights={highlights}
        offset={offset}
      />
    </g>
  );
}

/** 原点は天板中央・上面。元画像の y=785 を天板に合わせてから微動を加える。 */
export function ClaudeDesk({
  time = 0,
  reading = 0,
  width = 1000,
  robotX = 150,
  robotScale = 0.9,
}: {
  time?: number;
  reading?: number;
  width?: number;
  robotX?: number;
  robotScale?: number;
}) {
  const read = Math.max(0, Math.min(1, reading));
  const breath = Math.sin((time * Math.PI * 2) / 4) * 2.5 * (1 - read);
  const tilt = read * (-2 + Math.sin(time * 1.4) * 0.5);
  const size = ART_SIZE * robotScale;
  return (
    <g>
      <g transform={`translate(${robotX} ${breath}) rotate(${tilt})`}>
        <Illustration src={robot} x={-size / 2} y={-785 * robotScale} size={size} />
      </g>
      {/* 白背景の挿絵より手前に天板を描き、カード類は呼び出し側でさらに重ねる。 */}
      <rect x={-width / 2 + 24} y={20} width={width - 48} height={122} rx={16} fill={colors.gray} />
      <rect x={-width / 2} width={width} height={30} rx={15} fill={colors.gray} />
      <text
        x={robotX}
        y={94}
        textAnchor="middle"
        fontSize={32}
        fontWeight={600}
        fill={colors.assistant}
      >
        Claude
      </text>
    </g>
  );
}

export function Understanding({ state }: { state: "question" | "yes" | "no" }) {
  return (
    <g>
      <rect x={-58} y={-54} width={116} height={100} rx={32} fill={colors.gray} />
      <path d="M -30 32 L -83 85 L 3 39 Z" fill={colors.gray} />
      <text
        y={21}
        textAnchor="middle"
        fontSize={68}
        fontWeight={700}
        fill={state === "yes" ? GREEN : state === "no" ? RED : colors.ink}
      >
        {state === "yes" ? "○" : state === "no" ? "×" : "?"}
      </text>
    </g>
  );
}

/** 閉じた封筒は240×160。口からのぞくカードで中身の色を見せる。 */
export function Envelope({
  open = 0,
  role = "user",
  peek = 1,
  front = false,
}: {
  open?: number;
  role?: Message["role"];
  peek?: number;
  front?: boolean;
}) {
  return front ? (
    <g>
      <path
        d="M -120 -36 L 0 29 L 120 -36 V 64 Q 120 80 104 80 H -104 Q -120 80 -120 64 Z"
        fill={colors.gray}
      />
      <path d="M -110 68 L 0 7 L 110 68 L 105 73 L 0 15 L -105 73 Z" fill="white" />
    </g>
  ) : (
    <g>
      <rect x={-120} y={-60} width={240} height={140} rx={16} fill={colors.gray} />
      <path d={`M -120 -52 L 0 ${-80 - open * 45} L 120 -52 Z`} fill={colors.gray} />
      <rect x={-99} y={-70} width={198} height={103} rx={9} fill={colors[role]} opacity={peek} />
    </g>
  );
}
