/**
 * default export / MotionProps。1920×1080、下 120px は字幕のため空けます。
 * 毎コマ全体を描き直します。Math.random・Date・前のコマの状態は使いません。
 * コピー先に合わせて remotion/lib への相対パスを直してください。
 */
import { useLayoutEffect, useRef } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../remotion/motions";

export default function SampleCanvas({ beats }: MotionProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = beatElapsed(beats, frame, fps)(0);
  useLayoutEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, 1920, 1080);
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, 1920, 1080);
    if (time < 0) return;
    for (let i = 0; i < 80; i++) {
      const phase = ((i * 37) % 80) / 80;
      const t = (time / 6 + phase) % 1;
      const x = 240 + t * 1440;
      const y = 500 + Math.sin(t * Math.PI * 2) * 180 + ((i * 17) % 41) - 20;
      ctx.globalAlpha = Math.min(1, time * 2, t * 10, (1 - t) * 10);
      ctx.fillStyle = i % 3 ? "#2563EB" : "#8330C7";
      ctx.beginPath();
      ctx.arc(x, y, 8 + (i % 5), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }, [time]);
  return <canvas ref={canvas} width={1920} height={1080} style={{ width: 1920, height: 1080 }} />;
}
