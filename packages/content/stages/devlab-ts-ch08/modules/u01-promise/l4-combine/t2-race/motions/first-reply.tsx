import { useCurrentFrame, useVideoConfig } from "remotion";
import { CodePane, fadeAt } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, LINE, Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";

const successLines = [
  "const started = Date.now();",
  'const branchA = replyFrom("分館 A", 600);',
  'const branchB = replyFrom("分館 B", 300);',
  "Promise.race([branchA, branchB]).then((branch) => {",
  "  console.log(branch, Date.now() - started);",
  "});",
];
const failureLines = [
  "const started = Date.now();",
  'const branchA = replyFrom("分館 A", 600);',
  "const branchB = new Promise<string>((_resolve, reject) => {",
  '  setTimeout(() => reject(new Error("貸出中")), 300);',
  "});",
  "Promise.race([branchA, branchB]).catch((reason: unknown) => {",
  "  console.log(String(reason), Date.now() - started);",
  "});",
];

export function BranchRace({ beats, failed = false }: MotionProps & { failed?: boolean }) {
  const time = useCurrentFrame() / useVideoConfig().fps;
  const enter = (index: number) => fadeAt(time, beats[index].start, 0.5);
  const focus = failed ? [3, 5, 1, 6] : [1, 1, 2, 4];
  const beginB = failed ? 0 : 2;
  const showA = failed ? 2 : 1;
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} aria-hidden="true">
      <CodePane
        x={48}
        y={248}
        width={976}
        time={time}
        lines={failed ? failureLines : successLines}
        fontSize={24}
        lit={focus.map((line, index) => ({ at: beats[index].start, lines: [line] }))}
        underlines={[
          {
            line: failed ? 5 : 3,
            text: "Promise.race",
            color: VIOLET,
            from: beats[failed ? 1 : 3].start,
          },
        ]}
      />
      <Text x={1090} y={236} size={32} anchor="start">
        問い合わせからの時間
      </Text>
      <path
        d="M1240 325H1810M1240 510H1810M1510 277V565"
        stroke={LINE}
        strokeWidth={4}
        fill="none"
      />
      <Text x={1240} y={615} size={28}>
        0 秒
      </Text>
      <Text x={1510} y={615} size={28}>
        約 0.3 秒
      </Text>
      <Text x={1780} y={615} size={28}>
        約 0.6 秒
      </Text>
      <Text x={1120} y={337} size={35} fill={BLUE}>
        分館 A
      </Text>
      <Text x={1120} y={522} size={35} fill={VIOLET}>
        分館 B
      </Text>
      <g opacity={enter(showA)}>
        <line x1={1240} x2={1780} y1={325} y2={325} stroke={BLUE} strokeWidth={7} />
        <circle cx={1780} cy={325} r={13} fill={BLUE} />
        <Text x={1780} y={292} size={30} fill={BLUE}>
          成功
        </Text>
      </g>
      <g opacity={enter(beginB)}>
        <line x1={1240} x2={1510} y1={510} y2={510} stroke={VIOLET} strokeWidth={7} />
        <circle cx={1510} cy={510} r={13} fill={VIOLET} />
        <Text x={1510} y={474} size={30} fill={VIOLET}>
          {failed ? "失敗" : "成功"}
        </Text>
      </g>
      <g opacity={enter(failed ? 1 : 3)}>
        <rect
          x={1100}
          y={675}
          width={748}
          height={120}
          rx={18}
          fill="#f8f4ff"
          stroke={VIOLET}
          strokeWidth={4}
        />
        <Text x={1474} y={749} size={40} fill={VIOLET}>
          {failed ? "結果は貸出中の失敗" : "結果は分館 B"}
        </Text>
      </g>
    </svg>
  );
}

export default BranchRace;
