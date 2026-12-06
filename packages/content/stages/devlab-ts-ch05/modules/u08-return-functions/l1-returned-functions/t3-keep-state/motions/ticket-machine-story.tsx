// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「受付に、席の番号札を出す発券機があります。」発券機が上から降り、窓には 10 が入っている。
// 1 「発券機の中には、番号が入っています。」青の付箋が窓の左上に貼られ、窓を囲む。
// 2 「ボタンを押すと、番号を一つ進めて、11 の札を出します。」紫の付箋が右から貼られ、
//   ボタンが縮んで戻る。窓の 10 が 11 に替わり、口から札「11」が出る。
// 3 「札を出したあとも、発券機の中の番号は 11 のままです。」札を右に移して天板に立たせ、窓を囲む。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (付箋は回転前)
// 0: 発券機 [780,185,360,460]、窓の白い面 [850,248,220,120]。
// 1: 0 に青の付箋 [625,182,248,68]、窓の強調枠 [827,225,266,166] を追加。
// 2: 紫の付箋 [1100,435,156,68]、出口の札「11」 [885,569,150,190]。窓は 11、強調枠は消える。
// 3: 天板の札「11」 [1275,455,150,190]。窓は 11 のまま、強調枠が戻る。

import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import ticketImage from "../assets/art/number-ticket.png";
import desk from "../assets/art/reception-desk.png";
import machine from "../assets/art/ticket-machine.png";
import { blue, pink, useMotionTime, violet } from "./issuer-parts";

const deskTop = 645;
const machineSize = { width: 360, height: 460 };
const machineX = (1920 - machineSize.width) / 2;
const machineTop = deskTop - machineSize.height;
const windowFace = { x: 70, y: 63, width: 220, height: 120 };
const button = { x: 180, y: 284, radius: 45 };
const outlet = { x: 90, y: 376, width: 180, height: 16 };
const ticketSize = { width: 150, height: 190 };
const ticketFace = { x: 2, y: 8, width: 146, height: 180 };

function position(x: number, y: number, width: number, height: number) {
  return { position: "absolute", left: x, top: y, width, height } as const;
}

const centeredText = {
  display: "grid",
  placeItems: "center",
  lineHeight: 1,
  fontFamily: "JetBrains Mono",
  fontVariantLigatures: "none",
} as const;

const numberStyle = { ...centeredText, color: "#0E0E10", fontWeight: 700 };
const easeOut = (progress: number) => 1 - (1 - progress) ** 3;
const easeInOut = (progress: number) => progress ** 2 * (3 - 2 * progress);
const startOfTicket = machineX + outlet.x + (outlet.width - ticketSize.width) / 2;
const mouthY = machineTop + outlet.y + outlet.height / 2;
const ticketRestX = 1275;

function Note({
  name,
  x,
  y,
  reveal,
  scale = 1,
}: {
  name: "nextSeat" | "issue";
  x: number;
  y: number;
  reveal: number;
  scale?: number;
}) {
  const isSeat = name === "nextSeat";
  return (
    <div
      style={{
        ...position(x, y, isSeat ? 248 : 156, 68),
        ...centeredText,
        borderRadius: 6,
        background: isSeat ? blue : violet,
        color: "#fff",
        fontSize: 44,
        opacity: Math.min(1, reveal * 4),
        transform: `rotate(${isSeat ? -3 : 3}deg) scale(${scale})`,
      }}
    >
      {name}
    </div>
  );
}

function Ticket({ x, y, clipped }: { x: number; y: number; clipped: boolean }) {
  const { width, height } = ticketSize;
  return (
    <div
      style={{
        ...position(x, y, width, height),
        clipPath: clipped ? `inset(${Math.max(0, mouthY - y)}px 0 0)` : undefined,
      }}
    >
      <Img src={ticketImage} alt="" style={position(0, 0, width, height)} />
      <div
        style={{
          ...position(ticketFace.x, ticketFace.y, ticketFace.width, ticketFace.height),
          ...numberStyle,
          fontSize: 64,
        }}
      >
        11
      </div>
    </div>
  );
}

export default function TicketMachineStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [0.45, 0.9, 1.65, 1.25]);
  const drop = easeOut(progress(0, 0, 0.4));
  const blueIn = progress(1, 0, 0.4);
  const bluePress = progress(1, 0.4, 0.58);
  const purpleIn = easeOut(progress(2, 0, 0.45));
  const press = Math.sin(Math.PI * progress(2, 0.45, 0.65));
  const advance = easeInOut(progress(2, 0.66, 1.02));
  const feed = progress(2, 1.02, 1.55);
  const slide = easeInOut(progress(3, 0, 0.64));
  const stand = easeInOut(progress(3, 0.64, 1.02));
  const windowFocus =
    progress(1, 0.56, 0.82) * (1 - progress(2, 0, 0.15)) + progress(3, 0.78, 1.12);

  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position(0, 0, 1920, 960)} />
      <div style={{ ...position(0, 0, 1920, 960), overflow: "hidden" }}>
        <div
          style={position(
            machineX,
            machineTop - 650 * (1 - drop),
            machineSize.width,
            machineSize.height,
          )}
        >
          <Img src={machine} alt="" style={position(0, 0, machineSize.width, machineSize.height)} />
          <div
            style={{
              ...position(windowFace.x, windowFace.y, windowFace.width, windowFace.height),
              overflow: "hidden",
              borderRadius: 12,
            }}
          >
            <div
              style={{
                ...position(0, -windowFace.height * advance, windowFace.width, windowFace.height),
                ...numberStyle,
                fontSize: 80,
              }}
            >
              10
            </div>
            <div
              style={{
                ...position(
                  0,
                  windowFace.height * (1 - advance),
                  windowFace.width,
                  windowFace.height,
                ),
                ...numberStyle,
                fontSize: 80,
              }}
            >
              11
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
        </div>
        <Ticket
          x={startOfTicket + (ticketRestX - startOfTicket) * slide}
          y={
            mouthY - ticketSize.height * (1 - feed) + (deskTop - ticketSize.height - mouthY) * stand
          }
          clipped={slide === 0}
        />
        <div
          style={{
            ...position(machineX + 47, machineTop + 40, 266, 166),
            border: `4px solid ${pink}`,
            borderRadius: 28,
            boxSizing: "border-box",
            opacity: windowFocus,
          }}
        />
        <Note
          name="nextSeat"
          x={625}
          y={182 - 102 * (1 - easeOut(blueIn))}
          reveal={blueIn}
          scale={1 - 0.06 * Math.sin(Math.PI * bluePress)}
        />
        <Note name="issue" x={1100 + 400 * (1 - purpleIn)} y={435} reveal={purpleIn} />
      </div>
    </div>
  );
}
