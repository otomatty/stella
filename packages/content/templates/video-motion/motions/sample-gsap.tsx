/**
 * default export / MotionProps。1920×1080、下 120px は字幕のため空けます。
 * 時刻だけで絵を決めます。Math.random・Date・状態の持ち越しは使いません。
 * コピー先に合わせて remotion/lib への相対パスを直してください。
 */
import { useCallback, useRef } from "react";
import { useTimeline } from "../../../remotion/lib/use-timeline";
import type { MotionProps } from "../../../remotion/motions";

const items = [0, 1, 2, 3, 4, 5];
export default function SampleGsap({ beats }: MotionProps) {
  const root = useRef<SVGSVGElement>(null);
  const build = useCallback(
    (timeline: gsap.core.Timeline) => {
      timeline.fromTo(
        ".token",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.18, ease: "power2.out" },
        beats[0].start,
      );
    },
    [beats],
  );
  useTimeline(root, build);
  return (
    <svg ref={root} width={1920} height={1080} viewBox="0 0 1920 1080">
      <rect width={1920} height={1080} fill="white" />
      {items.map((id) => (
        <rect
          key={id}
          className="token"
          x={300 + id * 230}
          y={440}
          width={170}
          height={170}
          rx={24}
          fill={id % 2 ? "#8330C7" : "#2563EB"}
        />
      ))}
    </svg>
  );
}
