// 東の窓口の発券機と、西の窓口の発券機の場面で共有する部品 (発券機・番号札・付箋・窓口の札)。
import { Img } from "remotion";
import ticketImage from "../assets/art/number-ticket.png";
import machine from "../assets/art/ticket-machine.png";
import { pink, violet } from "./issuers-parts";

export const S = 0.85;
export const deskTop = 645;
const machineSize = { width: 360, height: 460 };
const windowFace = { x: 70, y: 63, width: 220, height: 120 };
const button = { x: 180, y: 284, radius: 45 };
const outlet = { x: 90, y: 376, width: 180, height: 16 };
const ticketSize = { width: 150, height: 190 };
const ticketFace = { x: 2, y: 8, width: 146, height: 180 };
export const machineW = machineSize.width * S;
export const machineTop = deskTop - machineSize.height * S;
export const ticketW = ticketSize.width * S;
export const ticketH = ticketSize.height * S;
export const mouthY = machineTop + (outlet.y + outlet.height / 2) * S;
export const eastX = 560 - machineW / 2;
export const westX = 1360 - machineW / 2;

export function position(x: number, y: number, width: number, height: number) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

export const centeredText = {
  display: "grid",
  placeItems: "center",
  lineHeight: 1,
  fontFamily: "JetBrains Mono",
  fontVariantLigatures: "none",
} as const;
const numberStyle = { ...centeredText, color: "#0E0E10", fontWeight: 700 };
export const easeOut = (p: number) => 1 - (1 - p) ** 3;
export const easeInOut = (p: number) => p ** 2 * (3 - 2 * p);

export function Machine({
  x,
  drop,
  value,
  press,
  focus,
}: {
  x: number;
  drop: number;
  value: number;
  press: number;
  focus: number;
}) {
  const a = Math.floor(value + 1e-6);
  const shift = value - a;
  const top = machineTop - 650 * (1 - easeOut(drop));
  const num = { ...numberStyle, fontSize: 80 };
  return (
    <div
      style={{
        ...position(x, top, machineSize.width, machineSize.height),
        transform: `scale(${S})`,
        transformOrigin: "0 0",
      }}
    >
      <Img src={machine} alt="" style={position(0, 0, machineSize.width, machineSize.height)} />
      <div
        style={{
          ...position(windowFace.x, windowFace.y, windowFace.width, windowFace.height),
          overflow: "hidden",
          borderRadius: 12,
        }}
      >
        <div style={{ ...position(0, -windowFace.height * shift, 220, 120), ...num }}>{a}</div>
        <div style={{ ...position(0, windowFace.height * (1 - shift), 220, 120), ...num }}>
          {a + 1}
        </div>
      </div>
      {press > 0.001 && (
        <>
          <div
            style={{
              ...position(button.x - 47, button.y - 47, 94, 94),
              borderRadius: "50%",
              background: "#fff",
            }}
          />
          <Img
            src={machine}
            alt=""
            style={{
              ...position(0, 0, machineSize.width, machineSize.height),
              clipPath: `circle(${button.radius}px at ${button.x}px ${button.y}px)`,
              transformOrigin: `${button.x}px ${button.y}px`,
              transform: `scale(${1 - 0.14 * press})`,
            }}
          />
        </>
      )}
      <div
        style={{
          ...position(47, 40, 266, 166),
          border: `4px solid ${pink}`,
          borderRadius: 28,
          boxSizing: "border-box",
          opacity: focus,
        }}
      />
    </div>
  );
}

export function Ticket({
  n,
  from,
  rest,
  feed,
  slide,
  stand,
  opacity = 1,
}: {
  opacity?: number;
  n: number;
  from: number;
  rest: number;
  feed: number;
  slide: number;
  stand: number;
}) {
  if (feed <= 0) return null;
  const x = from + (rest - from) * slide;
  const y = mouthY - ticketH * (1 - feed) + (deskTop - ticketH - mouthY) * stand;
  return (
    <div
      style={{
        ...position(x, y, ticketW, ticketH),
        opacity,
        clipPath: slide === 0 ? `inset(${Math.max(0, mouthY - y)}px 0 0)` : undefined,
      }}
    >
      <div
        style={{
          ...position(0, 0, ticketSize.width, ticketSize.height),
          transform: `scale(${S})`,
          transformOrigin: "0 0",
        }}
      >
        <Img src={ticketImage} alt="" style={position(0, 0, ticketSize.width, ticketSize.height)} />
        <div
          style={{
            ...position(ticketFace.x, ticketFace.y, ticketFace.width, ticketFace.height),
            ...numberStyle,
            fontSize: 64,
          }}
        >
          {n}
        </div>
      </div>
    </div>
  );
}

export function Sticker({
  name,
  x,
  y,
  reveal,
}: {
  name: string;
  x: number;
  y: number;
  reveal: number;
}) {
  return (
    <div
      style={{
        ...position(x + 200 * (1 - easeOut(reveal)), y, 156, 68),
        ...centeredText,
        borderRadius: 6,
        background: violet,
        color: "#fff",
        fontSize: 44,
        opacity: Math.min(1, reveal * 4),
        transform: "rotate(3deg)",
      }}
    >
      {name}
    </div>
  );
}

export function Label({ text, x, reveal }: { text: string; x: number; reveal: number }) {
  return (
    <div
      style={{
        ...position(x, 180 + 16 * (1 - reveal), 220, 56),
        display: "grid",
        placeItems: "center",
        borderRadius: 10,
        background: "#DDDDE2",
        color: "#0E0E10",
        fontFamily: "Noto Sans JP",
        fontWeight: 700,
        fontSize: 32,
        opacity: reveal,
      }}
    >
      {text}
    </div>
  );
}
