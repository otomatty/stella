// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域。発券機と札は 0.85 倍)
// 0 「東の窓口に、席の番号札を出す発券機があります。」東の発券機が上から降り、窓には 10 が入っている。灰の札「東の窓口」が上に出る。
// 1 「ボタンを 2 回押すと、中の番号は 12 まで進みます。」紫の付箋 east を東のボタンの脇に貼る。
//   ボタンが 2 回押され、窓が 10 → 11 → 12。札「11」「12」が順に出口から出て、脇の天板に並んで立つ。
// 2 「西の窓口には、発券機をもう 1 台置きます。」西の発券機が上から降り、窓には 10。札「西の窓口」と紫の付箋 west が出る。
// 3 「西の発券機の中の番号は、10 から始まります。」西の窓をピンクの枠で囲む。東の窓は 12 のまま。
// 4 「西のボタンを押すと、西の番号だけが 11 に進みます。」西のボタンが押され、窓が 10 → 11。
//   札「11」が西の出口から出て脇に立つ。東の窓 (12) は動かない。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (付箋は回転前)
// 0: 東の発券機 [407,254,306,391]、札「東の窓口」 [450,180,220,56]。
// 1: 付箋 east [225,461,156,68]、札「11」 [735,484,128,162]、札「12」 [873,484,128,162]。窓は 12。
// 2: 西の発券機 [1207,254,306,391]、札「西の窓口」 [1250,180,220,56]、付箋 west [1030,461,156,68]。
// 3: 西の窓の強調枠 [1247,288,226,141]。
// 4: 札「11」 [1535,484,128,162]。西の窓は 11。

import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import ticketImage from "../assets/art/number-ticket.png";
import desk from "../assets/art/reception-desk.png";
import machine from "../assets/art/ticket-machine.png";
import { pink, useMotionTime, violet } from "./issuers-parts";

const S = 0.85;
const deskTop = 645;
const machineSize = { width: 360, height: 460 };
const windowFace = { x: 70, y: 63, width: 220, height: 120 };
const button = { x: 180, y: 284, radius: 45 };
const outlet = { x: 90, y: 376, width: 180, height: 16 };
const ticketSize = { width: 150, height: 190 };
const ticketFace = { x: 2, y: 8, width: 146, height: 180 };
const machineW = machineSize.width * S;
const machineTop = deskTop - machineSize.height * S;
const ticketW = ticketSize.width * S;
const ticketH = ticketSize.height * S;
const mouthY = machineTop + (outlet.y + outlet.height / 2) * S;
const eastX = 560 - machineW / 2;
const westX = 1360 - machineW / 2;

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
const easeOut = (p: number) => 1 - (1 - p) ** 3;
const easeInOut = (p: number) => p ** 2 * (3 - 2 * p);

function Machine({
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

function Ticket({
  n,
  from,
  rest,
  feed,
  slide,
  stand,
}: {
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

function Sticker({ name, x, y, reveal }: { name: string; x: number; y: number; reveal: number }) {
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

function Label({ text, x, reveal }: { text: string; x: number; reveal: number }) {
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

export default function TwoMachinesStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [1.0, 2.5, 1.3, 0.7, 1.2]);
  const eastFrom = eastX + (machineW - ticketW) / 2;
  const westFrom = westX + (machineW - ticketW) / 2;
  const press1 = Math.sin(Math.PI * progress(1, 0.3, 0.5));
  const press2 = Math.sin(Math.PI * progress(1, 1.3, 1.5));
  const eastValue = 10 + easeInOut(progress(1, 0.42, 0.7)) + easeInOut(progress(1, 1.4, 1.7));
  const westPress = Math.sin(Math.PI * progress(4, 0, 0.2));
  const westValue = 10 + easeInOut(progress(4, 0.1, 0.4));
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "#fff" }}>
      <Img src={desk} alt="" style={position(0, 0, 1920, 960)} />
      <div style={{ ...position(0, 0, 1920, 960), overflow: "hidden" }}>
        <Machine
          x={eastX}
          drop={progress(0, 0, 0.45)}
          value={eastValue}
          press={Math.max(press1, press2)}
          focus={0}
        />
        <Machine
          x={westX}
          drop={progress(2, 0, 0.45)}
          value={westValue}
          press={westPress}
          focus={progress(3, 0, 0.4)}
        />
        <Ticket
          n={11}
          from={eastFrom}
          rest={735}
          feed={progress(1, 0.7, 0.9)}
          slide={easeInOut(progress(1, 0.9, 1.2))}
          stand={easeInOut(progress(1, 1.2, 1.45))}
        />
        <Ticket
          n={12}
          from={eastFrom}
          rest={873}
          feed={progress(1, 1.7, 1.9)}
          slide={easeInOut(progress(1, 1.9, 2.2))}
          stand={easeInOut(progress(1, 2.2, 2.45))}
        />
        <Ticket
          n={11}
          from={westFrom}
          rest={1535}
          feed={progress(4, 0.4, 0.6)}
          slide={easeInOut(progress(4, 0.6, 0.9))}
          stand={easeInOut(progress(4, 0.9, 1.15))}
        />
        <Label text="東の窓口" x={450} reveal={progress(0, 0.5, 0.9)} />
        <Label text="西の窓口" x={1250} reveal={progress(2, 0.45, 0.8)} />
        <Sticker name="east" x={225} y={461} reveal={progress(1, 0, 0.3)} />
        <Sticker name="west" x={1030} y={461} reveal={progress(2, 0.8, 1.15)} />
      </div>
    </div>
  );
}
