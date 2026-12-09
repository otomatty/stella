import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const branches = [
  { x: 390, count: 3, label: "分館 1" },
  { x: 960, count: 2, label: "分館 2" },
  { x: 1530, count: 5, label: "分館 3" },
];

export default function BranchRequests({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const progress = (index: number, duration: number) =>
    interpolate(time, [beats[index].start, beats[index].start + duration], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  const send = progress(6, 1);
  const refuse = progress(8, 0.55);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      {branches.map(({ x, count, label }, index) => {
        const receive = progress(7, [1.3, 0.45, 0.9][index]);
        const color = index === 1 ? VIOLET : BLUE;
        return (
          <g key={label}>
            <path
              d={`M${x - 130} 340v-108L${x} 155l130 77v108z`}
              fill="#f5f5ff"
              stroke={color}
              strokeWidth={5}
            />
            <rect x={x - 24} y={248} width={48} height={92} rx={4} fill={color} opacity={0.24} />
            <Text x={x} y={392} size={39} fill={color}>
              {label}
            </Text>
            <path
              d={`M960 670L${x} 435`}
              stroke={color}
              strokeWidth={3}
              strokeDasharray="10 14"
              opacity={0.4 * send}
            />
            <g
              opacity={send * (1 - receive)}
              transform={`translate(${960 + (x - 960) * send} ${670 - 235 * send})`}
            >
              <rect
                x={-40}
                y={-26}
                width={80}
                height={52}
                rx={7}
                fill="#fff"
                stroke={color}
                strokeWidth={4}
              />
              <path d="m-36-19 36 27 36-27" fill="none" stroke={color} strokeWidth={3} />
            </g>
            <g
              opacity={fadeAt(time, beats[7].start, 0.2) * (1 - refuse)}
              transform={`translate(${x + (780 + index * 180 - x) * receive} ${435 + 246 * receive})`}
            >
              <rect
                x={-64}
                y={-36}
                width={128}
                height={66}
                rx={12}
                fill="#fff"
                stroke={color}
                strokeWidth={4}
              />
              <Text x={0} y={10} size={33} fill={color}>
                {count} 冊
              </Text>
            </g>
          </g>
        );
      })}
      <rect
        x={648}
        y={725}
        width={624}
        height={113}
        rx={16}
        fill="#f5f5ff"
        stroke={BLUE}
        strokeWidth={4}
      />
      <Text x={960} y={793} size={42}>
        取り寄せ窓口
      </Text>
      <Text x={960} y={911} size={35} opacity={fadeAt(time, beats[1].start, 0.5) * (1 - send)}>
        全部の返事を待って集計
      </Text>
      <Text
        x={960}
        y={911}
        size={35}
        fill={BLUE}
        opacity={fadeAt(time, beats[7].start + 1.3, 0.45) * (1 - refuse)}
      >
        3 館の返事がそろった
      </Text>
      <g opacity={refuse} transform={`translate(960 ${435 + 246 * refuse})`}>
        <rect
          x={-137}
          y={-36}
          width={274}
          height={66}
          rx={12}
          fill="#fff"
          stroke={VIOLET}
          strokeWidth={4}
        />
        <Text x={0} y={10} size={33} fill={VIOLET}>
          分館 2 が断る
        </Text>
      </g>
      <Text
        x={960}
        y={911}
        size={35}
        fill={VIOLET}
        opacity={fadeAt(time, beats[8].start + 0.55, 0.4)}
      >
        集計を取りやめる
      </Text>
    </svg>
  );
}
