// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「窓口に、番号札の発券機を一台置きます。」発券機が上から降りる。青の付箋 stamp が貼られる。窓は 0。付箋 desk は天板の左にある。
// 1 「発券機の中には、番号が入っています。」窓をピンクの枠で囲む。
// 2 「ボタンを押すと、番号を一つ進めて、札を出します。」ボタンが沈み、窓が 0 から 1 に替わる。出口から札 R-01 が出て天板の右へ移る。
// 3 「次に押すと、同じ発券機が続きの番号を出します。」もう一度ボタン。窓が 1 から 2。札 R-02 が R-01 の右に並ぶ。
// 4 「窓口は番号を数えず、発券機に任せます。」付箋 desk から発券機へ紫の矢印。窓の枠は戻る。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (付箋は回転前)
// 0: 発券機 [780,185,360,460]、窓の白い面 [850,248,220,120]、付箋 stamp [625,182,200,68]、付箋 desk [420,560,200,68]。
// 1: 0 に窓の強調枠 [827,225,266,166] を追加。
// 2: 1 に札 R-01 [1260,455,150,190]。窓は 1。
// 3: 2 に札 R-02 [1440,455,150,190]。窓は 2。
// 4: 3 に矢印 [620,596,150,30]。強調枠は消える。

import { Img } from "remotion";
import type { MotionProps } from "../../../../../../../remotion/motions";
import desk from "../assets/art/reception-desk.png";
import ticketImage from "../assets/art/number-ticket.png";
import machine from "../assets/art/ticket-machine.png";
import {
  blue,
  centeredText,
  easeInOut,
  easeOut,
  ink,
  Note,
  pink,
  position,
  useMotionTime,
  violet,
} from "./notice-parts";

const deskTop = 645;
const machineSize = { width: 360, height: 460 };
const machineX = (1920 - machineSize.width) / 2;
const machineTop = deskTop - machineSize.height;
const windowFace = { x: 70, y: 63, width: 220, height: 120 };
const button = { x: 180, y: 284, radius: 45 };
const outlet = { x: 90, y: 376, width: 180, height: 16 };
const ticketSize = { width: 150, height: 190 };
const startX = machineX + outlet.x + (outlet.width - ticketSize.width) / 2;
const mouthY = machineTop + outlet.y + outlet.height / 2;

function Ticket({ text, x, y, clipped }: { text: string; x: number; y: number; clipped: boolean }) {
  return (
    <div
      style={{
        ...position(x, y, ticketSize.width, ticketSize.height),
        clipPath: clipped ? `inset(${Math.max(0, mouthY - y)}px 0 0)` : undefined,
      }}
    >
      <Img src={ticketImage} alt="" style={position(0, 0, ticketSize.width, ticketSize.height)} />
      <div
        style={{
          ...position(2, 8, 146, 180),
          ...centeredText,
          color: ink,
          fontSize: 40,
          fontWeight: 700,
        }}
      >
        {text}
      </div>
    </div>
  );
}

type Issue = { feed: number; slide: number; stand: number };

function IssuedTicket({
  text,
  restX,
  feed,
  slide,
  stand,
}: Issue & { text: string; restX: number }) {
  if (feed <= 0) return null;
  return (
    <Ticket
      text={text}
      x={startX + (restX - startX) * slide}
      y={mouthY - ticketSize.height * (1 - feed) + (deskTop - ticketSize.height - mouthY) * stand}
      clipped={slide === 0}
    />
  );
}

export default function NoticeMachineStory({ beats }: MotionProps) {
  const { progress } = useMotionTime(beats, [0.9, 0.9, 2.3, 2.3, 1.2]);
  const drop = easeOut(progress(0, 0, 0.4));
  const stampIn = progress(0, 0.45, 0.85);
  const deskIn = 1;
  const focus = progress(1, 0, 0.3) * (1 - progress(4, 0, 0.3));
  const press = (beat: number) => Math.sin(Math.PI * progress(beat, 0.2, 0.8));
  const advance = (beat: number) => easeInOut(progress(beat, 0.4, 0.8));
  const issue = (beat: number): Issue => ({
    feed: progress(beat, 0.8, 1.2),
    slide: easeInOut(progress(beat, 1.2, 1.8)),
    stand: easeInOut(progress(beat, 1.6, 2.1)),
  });
  const pressNow = Math.max(press(2), press(3));
  const adv = advance(2) + advance(3);
  const arrow = progress(4, 0.1, 0.5);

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
            {[0, 1, 2].map((n) => (
              <div
                key={n}
                style={{
                  ...position(
                    0,
                    windowFace.height * (n - adv),
                    windowFace.width,
                    windowFace.height,
                  ),
                  ...centeredText,
                  color: ink,
                  fontWeight: 700,
                  fontSize: 80,
                }}
              >
                {n}
              </div>
            ))}
          </div>
          {pressNow > 0.001 && (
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
                  transform: `scale(${1 - 0.14 * pressNow})`,
                }}
              />
            </>
          )}
        </div>
        <IssuedTicket text="R-01" restX={1260} {...issue(2)} />
        <IssuedTicket text="R-02" restX={1440} {...issue(3)} />
        <div
          style={{
            ...position(machineX + 47, machineTop + 40, 266, 166),
            border: `4px solid ${pink}`,
            borderRadius: 28,
            boxSizing: "border-box",
            opacity: focus,
          }}
        />
        <Note
          name="stamp"
          x={625}
          y={182 - 60 * (1 - easeOut(stampIn))}
          reveal={stampIn}
          color={blue}
        />
        <Note name="desk" x={420} y={560} reveal={deskIn} color={violet} />
        <svg
          width={1920}
          height={960}
          viewBox="0 0 1920 960"
          style={{ position: "absolute", left: 0, top: 0, opacity: arrow }}
        >
          <path
            d="M620 611 H770 M756 601 L770 611 L756 621"
            fill="none"
            stroke={violet}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
