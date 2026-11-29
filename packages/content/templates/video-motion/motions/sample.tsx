/**
 * default export の React 部品。MotionProps の beats / duration は秒です。
 * 1920×1080 に描き、下 120px は字幕のため空けます。
 * 時刻だけで絵を決めます。Math.random・Date・状態の持ち越しは使いません。
 * コピー先に合わせて remotion/lib への相対パスを直してください。
 */
import { evolvePath } from "@remotion/paths";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { beatElapsed } from "../../../remotion/lib/beat-clock";
import type { MotionProps } from "../../../remotion/motions";

export default function Sample({ beats }: MotionProps) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // at(i): beats[i].start からの秒数。spring へ渡すときは fps を掛けます。
  const at = beatElapsed(beats, frame, fps);
  const appear = spring({ frame: Math.max(0, at(0) * fps), fps, config: { damping: 20 } });
  const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
  const line = interpolate(at(1), [0, 1], [0, 1], clamp);
  const path = "M700 530 H1150";
  const count = Math.round(interpolate(at(2), [0, 1.5], [0, 100], clamp));
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <rect width={1920} height={1080} fill="white" />
      <g opacity={appear} transform={`translate(400 ${440 + (1 - appear) * 60})`}>
        <rect width={260} height={180} rx={24} fill="#2563EB" />
        <text x={130} y={105} textAnchor="middle" fontSize={44} fill="white">
          入力
        </text>
      </g>
      <path d={path} fill="none" stroke="#8330C7" strokeWidth={12} {...evolvePath(line, path)} />
      <rect x={1200} y={440} width={320} height={180} rx={24} fill="#DDDDE2" />
      <text
        x={1360}
        y={555}
        textAnchor="middle"
        fontFamily="JetBrains Mono"
        fontSize={80}
        fill="#8330C7"
      >
        {count}
      </text>
    </svg>
  );
}
