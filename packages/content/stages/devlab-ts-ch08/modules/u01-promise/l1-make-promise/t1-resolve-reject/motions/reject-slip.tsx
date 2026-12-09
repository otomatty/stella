// 成功の票と見比べながら、失敗の理由と成功の値の型を分けて読む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import { Text, VIOLET } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Ticket, useTicketTime } from "./ticket";

const lines = [
  "function unavailableSlip(): Promise<never> {",
  '  return Promise.reject(new Error("貸出中です"));',
  "}",
  "unavailableSlip().catch(() => {});",
];

export default function RejectSlip({ beats }: MotionProps) {
  const { time, enter } = useTicketTime(beats);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" aria-hidden="true">
      <CodePane
        x={48}
        y={310}
        width={976}
        time={time}
        lines={lines}
        lit={[1, 0, 3].map((line, i) => ({ at: beats[i].start, lines: [line] }))}
        underlines={[
          {
            line: 1,
            text: "Promise.reject",
            color: VIOLET,
            from: beats[0].start,
            to: beats[1].start,
          },
          { line: 0, text: "never", color: VIOLET, from: beats[1].start, to: beats[2].start },
          { line: 3, text: "catch", color: VIOLET, from: beats[2].start },
        ]}
      />
      <Ticket x={1190} y={165} label="Promise<string>" value="月の本" />
      <Ticket
        x={1190}
        y={405}
        label="Promise<never>"
        value="貸出中です"
        color={VIOLET}
        opacity={enter(0)}
      />
      <Text x={1450} y={646} size={34} fill={VIOLET} opacity={enter(1)}>
        成功の値は届かない
      </Text>
      <Text x={1450} y={711} size={34} opacity={enter(2)}>
        catch が失敗を受け取る
      </Text>
    </svg>
  );
}
