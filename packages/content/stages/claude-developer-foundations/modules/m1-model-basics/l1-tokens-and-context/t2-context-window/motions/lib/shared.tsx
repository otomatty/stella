// ponytail: 問題の部品はトピックごとに写している。3 本目以降で remotion/lib へ共通化する
import type { ReactNode } from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../../../../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../../../../../../remotion/motions";

export const colors = ["#2563EB", "#8330C7", "#475569"] as const;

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
    <div
      style={{
        position: "relative",
        width: 1920,
        height: 1080,
        background: "white",
        color: "#0E0E10",
      }}
    >
      {children}
    </div>
  );
}
