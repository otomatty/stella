import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, LINE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const lines = [
  "const started = Date.now();",
  'console.log("1 注文", Date.now() - started);',
  "setTimeout(() => {",
  '  console.log("3 届いた", Date.now() - started);',
  "}, 300);",
  'console.log("2 次の人へ", Date.now() - started);',
];

export default function TimerOrder({ beats }: MotionProps) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const enter = (index: number) => fadeAt(time, beats[index].start, 0.5);
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={48}
        y={260}
        width={976}
        time={time}
        lines={lines}
        fontSize={26}
        lit={[0, 1, 2, 5, 3].map((line, index) => ({ at: beats[index].start, lines: [line] }))}
        underlines={[
          { line: 2, text: "setTimeout", color: VIOLET, from: beats[2].start, to: beats[3].start },
          { line: 3, text: '"3 届いた"', color: VIOLET, from: beats[4].start },
        ]}
      />
      <Text x={1100} y={245} size={35} anchor="start">
        上から進む行
      </Text>
      <path d="M1100 300H1800l-16-10m16 10-16 10" stroke={LINE} strokeWidth={5} fill="none" />
      <Text x={1190} y={365} size={34} fill={BLUE} opacity={enter(1)}>
        1 注文
      </Text>
      <Text x={1460} y={365} size={34} fill={VIOLET} opacity={enter(2)}>
        関数を予約
      </Text>
      <Text x={1730} y={365} size={34} fill={BLUE} opacity={enter(3)}>
        2 次の人へ
      </Text>
      <Text x={1100} y={490} size={35} anchor="start">
        実際に出力される時刻
      </Text>
      <path d="M1100 545H1800l-16-10m16 10-16 10" stroke={LINE} strokeWidth={5} fill="none" />
      <Text x={1180} y={610} size={30}>
        約 0 秒
      </Text>
      <Text x={1730} y={610} size={30}>
        約 0.3 秒
      </Text>
      <Text x={1180} y={672} size={35} fill={BLUE} opacity={enter(1)}>
        1 注文
      </Text>
      <Text x={1180} y={735} size={35} fill={BLUE} opacity={enter(3)}>
        2 次の人へ
      </Text>
      <g opacity={enter(4)}>
        <circle cx={1730} cy={545} r={12} fill={VIOLET} />
        <Text x={1730} y={672} size={35} fill={VIOLET}>
          3 届いた
        </Text>
      </g>
    </svg>
  );
}
