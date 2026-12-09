// slip、約束の型、成功したときに受け取る値を順に結び付ける。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import { BLUE, Text } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Ticket, useTicketTime } from "./ticket";

const lines = ["const slip: Promise<string> =", '  Promise.resolve("月の本");'];

export default function ResolveSlip({ beats }: MotionProps) {
  const { time, enter } = useTicketTime(beats);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" aria-hidden="true">
      <CodePane
        x={48}
        y={310}
        width={976}
        time={time}
        lines={lines}
        lit={[0, 0, 0, 1, 0].map((line, i) => ({ at: beats[i].start, lines: [line] }))}
        underlines={[
          { line: 0, text: "slip", color: BLUE, from: beats[0].start, to: beats[1].start },
          { line: 0, text: "Promise", color: BLUE, from: beats[1].start, to: beats[2].start },
          { line: 0, text: "string", color: BLUE, from: beats[2].start, to: beats[3].start },
          {
            line: 1,
            text: "Promise.resolve",
            color: BLUE,
            from: beats[3].start,
            to: beats[4].start,
          },
          { line: 0, text: "slip", color: BLUE, from: beats[4].start },
        ]}
      />
      <Ticket x={1190} y={270} label="取り寄せ票" value="月の本" opacity={1 - enter(1)} />
      <Ticket x={1190} y={270} label="Promise<string>" opacity={enter(1)} />
      <Text x={1450} y={418} size={36} fill={BLUE} opacity={enter(2) * (1 - enter(3))}>
        string
      </Text>
      <Text x={1450} y={418} size={36} opacity={enter(3)}>
        月の本
      </Text>
      <Text x={1450} y={239} size={34} fill={BLUE} opacity={enter(4)}>
        slip
      </Text>
    </svg>
  );
}
