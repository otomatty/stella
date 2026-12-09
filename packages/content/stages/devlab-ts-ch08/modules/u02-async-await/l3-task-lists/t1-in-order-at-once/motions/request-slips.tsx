import { useCurrentFrame, useVideoConfig } from "remotion";
import { fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const slips = [
  { label: "本の取り寄せ", code: "a", color: BLUE, x: 270 },
  { label: "貸出票の印刷", code: "b", color: VIOLET, x: 660 },
];

export default function RequestSlips({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const isPurpose = beats.length === 4;
  const first = fadeAt(time, beats[isPurpose ? 1 : 2].start, 1);
  const second = isPurpose ? fadeAt(time, beats[2].start, 1) : 0;
  const question = isPurpose ? fadeAt(time, beats[3].start, 0.4) : 0;
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <rect x={182} y={250} width={840} height={503} rx={20} fill="#f5f5ff" />
      <rect x={1110} y={250} width={620} height={503} rx={20} fill="#f0f4ff" />
      <Text x={602} y={326} size={46}>
        手元の依頼用紙
      </Text>
      <Text x={1420} y={326} size={46}>
        図書室の窓口
      </Text>
      <path d="M1120 684h600" stroke={BLUE} strokeWidth={8} />
      <path d="M1120 698h600" stroke="#c8d8fe" strokeWidth={18} />
      {slips.map(({ label, code, color, x }, i) => {
        const progress = i === 0 ? first : second;
        const end = isPurpose ? 1130 + i * 300 : 1272;
        const position = x + (end - x) * progress;
        return (
          <g key={code} transform={`translate(${position} 390)`}>
            <path d="M0 0h228l56 56v224H0z" fill="#fff" stroke={color} strokeWidth={4} />
            <path
              d="M228 0v56h56M36 206h202m-202 30h176"
              fill="none"
              stroke={color}
              strokeWidth={4}
              opacity={0.6}
            />
            <Text x={56} y={60} size={46} fill={color}>
              {code}
            </Text>
            <Text x={142} y={158} size={33}>
              {label}
            </Text>
          </g>
        );
      })}
      <Text x={1420} y={808} size={37} opacity={question}>
        どう並べておく？
      </Text>
      <Text x={1420} y={808} size={37} fill={BLUE} opacity={isPurpose ? 0 : first}>
        取り寄せを開始
      </Text>
    </svg>
  );
}
