// 蔵書サイトについて、届いた返事から何を知りたいかを先に問う。
import { BLUE, LINE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Envelope, useResponseTime } from "./envelope";

export default function CatalogRequest({ beats }: MotionProps) {
  const { enter } = useResponseTime(beats);
  const response = enter(1);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" aria-hidden="true">
      <g transform="translate(180 245)">
        <rect width={650} height={410} rx={26} fill="#f7faff" stroke={LINE} strokeWidth={4} />
        <path d="M0 68H650" stroke={LINE} strokeWidth={4} />
        <circle cx={39} cy={34} r={8} fill={LINE} />
        <circle cx={68} cy={34} r={8} fill={LINE} />
        <Text x={325} y={155} size={48} fill={BLUE}>
          蔵書のサイト
        </Text>
        <rect
          x={90}
          y={194}
          width={470}
          height={90}
          rx={14}
          fill="#fff"
          stroke={BLUE}
          strokeWidth={3}
        />
        <Text x={325} y={254} size={43}>
          月の本
        </Text>
      </g>
      <g opacity={response}>
        <path d="M875 445h135m-25-17 25 17-25 17" fill="none" stroke={BLUE} strokeWidth={6} />
        <Envelope x={1130 - 85 * (1 - response)} y={330} label="返事" />
      </g>
      <Text x={1390} y={660} size={45} fill={VIOLET} opacity={enter(2)}>
        返事は成功？
      </Text>
    </svg>
  );
}
