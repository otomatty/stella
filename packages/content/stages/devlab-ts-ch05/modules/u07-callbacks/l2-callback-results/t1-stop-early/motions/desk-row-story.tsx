// 文と動きの対応 (背景 1920×960 は上端にそろえ、下 120px は字幕の領域)
// 0 「閲覧席が 3 つ並んでいます。」薄い机を 4、8、11 の順に出す。
// 1 「空いている席を、左から順に確かめます。」4 に紫の札と枠を出し、机を濃くして荷物を出す。
// 2 「4 番は使用中なので、次の席へ進みます。」4 の下に「使用中」。文の後半で札を持ち上げ、枠とともに 8 へ移す。
// 3 「8 番は空いています。」8 の机を濃くし、下に「空き」を出す。
// 4 「空いている席が見つかったので、11 番は確かめません。」8 をピンクの枠で囲む。11 は薄いまま「確かめない」を出す。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (紫の札は回転前)
// 0: 机 [180,420,440,400]・[740,420,440,400]・[1300,420,440,400]。番号札は各机の左上から [167,21,106,66]。
// 1: 紫の札 [496,388,220,64]、4 の枠 [172,412,456,416]、荷物 [285,546,230,120]。
// 2: 紫の札 [1056,388,220,64]、8 の枠 [732,412,456,416]、「使用中」[278,840,244,70]。
// 3: 2 に「空き」[838,840,244,70]。
// 4: 8 のピンクの枠 [732,412,456,416]、「確かめない」[1398,840,244,70]。

import type { CSSProperties } from "react";
import { Img } from "remotion";
import { fadeAt } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import deskItems from "../assets/art/desk-items.png";
import readingDesk from "../assets/art/reading-desk.png";
import readingRoom from "../assets/art/reading-room.png";
import {
  grey,
  ink,
  japanese,
  mono,
  pink,
  useBeatProgress,
  violet,
  white,
} from "./stop-early-parts";

const desks = [
  { seat: 4, x: 400 },
  { seat: 8, x: 960 },
  { seat: 11, x: 1520 },
] as const;
const deskTop = 420;
const deskWidth = 440;
const deskHeight = 400;

function position(left: number, top: number, width: number, height: number): CSSProperties {
  return { position: "absolute", left, top, width, height };
}

const centered = { display: "grid", placeItems: "center", lineHeight: 1 } as const;

const statuses = ["使用中", "空き", "確かめない"] as const;
type Status = (typeof statuses)[number];

function ResultTag({ x, status, opacity }: { x: number; status: Status; opacity: number }) {
  return (
    <div
      style={{
        ...position(x - 122, 840, 244, 70),
        ...centered,
        boxSizing: "border-box",
        borderRadius: 16,
        border: status === "空き" ? `4px solid ${pink}` : undefined,
        backgroundColor: status === "空き" ? white : grey,
        color: status === "確かめない" ? "#595961" : ink,
        fontSize: 40,
        fontWeight: 700,
        opacity,
      }}
    >
      {status}
    </div>
  );
}

function DeskFrame({ x, color, opacity }: { x: number; color: string; opacity: number }) {
  return (
    <div
      style={{
        ...position(x - deskWidth / 2 - 8, deskTop - 8, deskWidth + 16, deskHeight + 16),
        boxSizing: "border-box",
        border: `6px solid ${color}`,
        borderRadius: 27,
        opacity,
      }}
    />
  );
}

export default function DeskRowStory({ beats }: MotionProps) {
  const { time, progress } = useBeatProgress(beats);
  const firstCheck = progress(1, 0, 0.28);
  const secondCheck = progress(3, 0, 0.28);
  const found = progress(4, 0, 0.25);
  const { start, end } = beats[2];
  const half = (end - start) / 2;
  const move = fadeAt(time, start + half, Math.min(0.5, half * 0.8));
  const slide = fadeAt(move, 0.14, 0.72);
  const travel = slide ** 2 * (3 - 2 * slide);
  const lift = 44 * (fadeAt(move, 0, 0.18) - fadeAt(move, 0.82, 0.18));
  const desksRevealed = [firstCheck, secondCheck, 0];
  const resultsRevealed = [progress(2, 0, 0.26), progress(3, 0.2, 0.48), progress(4, 0.28, 0.54)];

  return (
    <div
      style={{
        ...position(0, 0, 1920, 1080),
        backgroundColor: white,
        color: ink,
        fontFamily: japanese,
      }}
    >
      <Img src={readingRoom} alt="" style={position(0, 0, 1920, 960)} />
      {desks.map(({ seat, x }, index) => {
        const left = x - deskWidth / 2;
        const show = progress(0, 0.23 * index, 0.23 * index + 0.28);
        return (
          <div key={seat} style={{ opacity: show }}>
            <Img
              src={readingDesk}
              alt=""
              style={{
                ...position(left, deskTop, deskWidth, deskHeight),
                opacity: 0.4 + 0.6 * desksRevealed[index],
              }}
            />
            <div
              style={{
                ...position(left + 167, deskTop + 21, 106, 66),
                ...centered,
                fontFamily: mono,
                fontSize: 44,
                fontWeight: 700,
              }}
            >
              {seat}
            </div>
            <ResultTag x={x} status={statuses[index]} opacity={resultsRevealed[index]} />
          </div>
        );
      })}
      <Img
        src={deskItems}
        alt=""
        style={{
          ...position(desks[0].x - 115, deskTop + 246 - 120, 230, 120),
          opacity: firstCheck,
        }}
      />
      <DeskFrame x={desks[0].x} color={violet} opacity={firstCheck * (1 - travel)} />
      <DeskFrame x={desks[1].x} color={violet} opacity={travel * (1 - found)} />
      <DeskFrame x={desks[1].x} color={pink} opacity={found} />
      <div
        style={{
          ...position(desks[0].x + 96 + (desks[1].x - desks[0].x) * travel, 388 - lift, 220, 64),
          ...centered,
          backgroundColor: violet,
          borderRadius: 10,
          color: white,
          fontSize: 40,
          fontWeight: 700,
          opacity: firstCheck,
          transform: "rotate(3deg)",
        }}
      >
        確かめる
      </div>
    </div>
  );
}
