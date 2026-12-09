import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { Text } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "const [member, loans] = await Promise.all([",
  "  fetchMember(id), fetchLoans(id),",
  "]);",
  "return { member, loans };",
];
const requests = [
  { label: "会員", call: "fetchMember(id)", value: "月の花子", y: 430, color: "#176486" },
  { label: "貸出", call: "fetchLoans(id)", value: "貸出 3件", y: 555, color: "#6544b2" },
];

export default function ParallelWaits({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const [start, wait, receive, combine] = beats;
  if (!start || !wait || !receive || !combine) return null;

  const progress = fadeAt(time, start.start, wait.start - start.start + 0.7);
  const received = fadeAt(time, receive.start);
  const combined = fadeAt(time, combine.start);

  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={80}
        y={365}
        width={890}
        fontSize={30}
        time={time}
        lines={lines}
        lit={[
          { at: start.start, lines: [1] },
          { at: wait.start, lines: [0] },
          { at: combine.start, lines: [3] },
        ]}
        underlines={requests.map(({ call, color }) => ({
          line: 1,
          text: call,
          color,
          from: start.start,
          to: receive.start,
        }))}
      />
      <Text x={1210} y={325} size={27}>
        開始
      </Text>
      <Text x={1570} y={325} size={27}>
        両方がそろう
      </Text>
      {requests.map(({ label, value, y, color }) => (
        <g key={label}>
          <Text x={1060} y={y + 8} size={28} fill={color} anchor="start">
            {label}
          </Text>
          <path d={`M1210 ${y} H1570`} stroke="#ded9e9" strokeWidth={6} strokeLinecap="round" />
          <path
            d={`M1210 ${y} H${1210 + 360 * progress}`}
            stroke={color}
            strokeWidth={10}
            strokeLinecap="round"
          />
          <Text x={1610} y={y + 8} size={27} fill={color} anchor="start" opacity={received}>
            {value}
          </Text>
        </g>
      ))}
      <g opacity={combined}>
        <path d="M1570 555 V630" stroke="#6544b2" strokeWidth={4} />
        <rect x={1360} y={630} width={420} height={80} rx={16} fill="#ede7f7" />
        <Text x={1570} y={680} size={30}>
          会員と貸出を一組にする
        </Text>
      </g>
    </svg>
  );
}
