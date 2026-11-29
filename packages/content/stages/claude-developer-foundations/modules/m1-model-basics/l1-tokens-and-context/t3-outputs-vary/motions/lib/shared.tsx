import type { ReactNode } from "react";
import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../../remotion/motions";
import reply1 from "../../../../../../../../shots/claude/order-chat-1-text.png";
import reply2 from "../../../../../../../../shots/claude/order-chat-2-text.png";
import reply3 from "../../../../../../../../shots/claude/order-chat-3-text.png";

import chat1 from "../../../../../../../../shots/claude/order-chat-1.png";
import chat2 from "../../../../../../../../shots/claude/order-chat-2.png";
import chat3 from "../../../../../../../../shots/claude/order-chat-3.png";

export const colors = ["#2563EB", "#8330C7", "#475569"] as const;
export const pink = "#E62F9A";

const chats = [chat1, chat2, chat3];
const replies = [reply1, reply2, reply3];
const initialCandidates = ["ご", "お", "恐"];

export const promptCrop = [208, 28, 848, 98] as const;
// 文字の上下に元画像で14px以上残し、下の操作アイコンは含めない。
export const replyCrops = [
  [30, 170, 980, 122],
  [30, 170, 980, 156],
  [30, 170, 980, 122],
] as const;
const apologyRegions = [
  [410, 178, 254, 38],
  [184, 212, 214, 38],
] as const;

export function progress(time: number, delay = 0, duration = 0.6) {
  return interpolate(time, [delay, delay + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function useBeats(beats: MotionProps["beats"]) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return beatElapsed(beats, frame, fps);
}

export function Stage({ children }: { children: ReactNode }) {
  return (
    <div style={{ position: "relative", width: 1920, height: 1080, background: "white" }}>
      {children}
    </div>
  );
}

export function Badge({ index }: { index: number }) {
  return (
    <div
      style={{
        color: colors[index],
        fontSize: 36,
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      {index + 1} 回目
    </div>
  );
}

/** 元画像のピクセルで切り抜き、表示倍率も1.4以下にする。 */
export function CaptureCrop({
  index = 0,
  prompt = false,
  scale = 1.4,
  highlight = 0,
}: {
  index?: number;
  prompt?: boolean;
  scale?: number;
  highlight?: number;
}) {
  const [x, y, width, height] = prompt ? promptCrop : replyCrops[index];
  const apology = apologyRegions[index];
  return (
    <div
      style={{
        position: "relative",
        width: width * scale,
        height: height * scale,
        overflow: "hidden",
        borderRadius: 12,
      }}
    >
      <Img
        src={replies[index]}
        style={{
          position: "absolute",
          maxWidth: "none",
          width: 1100 * scale,
          height: 385 * scale,
          left: -x * scale,
          top: -y * scale,
        }}
      />
      {!prompt && apology && (
        <div
          style={{
            position: "absolute",
            left: (apology[0] - x) * scale,
            top: (apology[1] - y) * scale,
            width: apology[2] * scale,
            height: apology[3] * scale,
            boxSizing: "border-box",
            border: `4px solid ${pink}`,
            borderRadius: 6,
            opacity: highlight,
          }}
        />
      )}
    </div>
  );
}

/** 各画面の左上に写った題で、別の会話であることを示す。 */
export function ChatTitle({ index }: { index: number }) {
  const scale = 1.4;
  return (
    <div
      style={{
        position: "relative",
        width: 300 * scale,
        height: 36 * scale,
        overflow: "hidden",
        borderRadius: 8,
      }}
    >
      <Img
        src={chats[index]}
        style={{
          position: "absolute",
          maxWidth: "none",
          width: 1500 * scale,
          height: 812 * scale,
          left: -48 * scale,
          top: -6 * scale,
        }}
      />
    </div>
  );
}

/** 棒は説明用であり、実際のモデルの確率を再現したものではない。 */
export function CandidateBars({
  concentration = 0,
  selected = -1,
  candidates = initialCandidates,
}: {
  concentration?: number;
  selected?: number;
  candidates?: readonly string[];
}) {
  return (
    <div style={{ width: 400 }}>
      {candidates.map((token, index) => (
        <div key={token} style={{ display: "flex", alignItems: "center", gap: 28, height: 68 }}>
          <span
            style={{
              minWidth: 80,
              textAlign: "center",
              fontSize: 36,
              whiteSpace: "nowrap",
              border: "3px solid " + (selected === index ? colors[1] : "#DDDDE2"),
              borderRadius: 10,
            }}
          >
            {token}
          </span>
          <div
            style={{
              width:
                [150, 86, 50][index] * (1 - concentration) + [260, 8, 4][index] * concentration,
              height: 26,
              borderRadius: 13,
              background: colors[2],
            }}
          />
        </div>
      ))}
    </div>
  );
}
