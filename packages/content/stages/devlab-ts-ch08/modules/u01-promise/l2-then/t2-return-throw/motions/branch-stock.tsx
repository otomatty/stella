// 二館の在庫を集めるときに、合計と数として読めない返事をどう扱うか問う。
import { useCurrentFrame, useVideoConfig } from "remotion";
import { fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, LINE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

export default function BranchStock({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const enter = (i: number) => fadeAt(time, beats[i].start, 0.5);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" aria-hidden="true">
      {[
        { x: 270, branch: 1 },
        { x: 735, branch: 3 },
      ].map(({ x, branch }) => (
        <g key={branch} transform={`translate(${x} 255)`}>
          <path d="M0 105 195 0l195 105Z" fill="#e5edfc" stroke={BLUE} strokeWidth={4} />
          <rect
            x={25}
            y={105}
            width={340}
            height={220}
            rx={8}
            fill="#f7faff"
            stroke={BLUE}
            strokeWidth={4}
          />
          <path d="M165 325V215h60v110" fill="#d5e4fb" stroke={BLUE} strokeWidth={4} />
          <Text x={195} y={183} size={40}>
            分館 {branch}
          </Text>
        </g>
      ))}
      <g opacity={enter(1)}>
        <path d="M1140 450h114m-23-17 23 17-23 17" fill="none" stroke={BLUE} strokeWidth={6} />
        <rect
          x={1285}
          y={355}
          width={365}
          height={190}
          rx={20}
          fill="#fff"
          stroke={LINE}
          strokeWidth={4}
        />
        <Text x={1467} y={465} size={46} fill={BLUE}>
          在庫の合計
        </Text>
      </g>
      <Text x={930} y={671} size={40} fill={VIOLET} opacity={enter(2)}>
        冊数の欄が「未集計」なら？
      </Text>
      <Text x={1467} y={680} size={73} fill={BLUE} opacity={enter(3)}>
        ?
      </Text>
    </svg>
  );
}
