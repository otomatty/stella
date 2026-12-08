import { CodePane } from "../../../../../../../../remotion/lib/code-pane";
import { Appear } from "./shared";
import { Chip, colors } from "./ui";

export const caseLines = ['allowedTools: ["Read", "Grep"],', 'permissionMode: "dontAsk",'];

/** 確認の問題と答えで共通の、左側の状況の図。x=40..960。stage = [コード, 断られる, 見えている]。 */
export function CaseView({ time, stage }: { time: number; stage: readonly number[] }) {
  return (
    <g>
      <Appear x={500} y={500} amount={stage[0]}>
        <g transform="translate(-500 -500)">
          <CodePane lines={caseLines} x={40} y={420} width={920} fontSize={30} time={time} />
        </g>
      </Appear>
      <Chip
        x={500}
        y={640}
        text="Write の呼び出しは、断られる"
        color={colors.red}
        font={28}
        amount={stage[1]}
      />
      <Chip
        x={500}
        y={760}
        text="それでも、Write は見えている"
        color={colors.claude}
        font={28}
        amount={stage[2]}
      />
    </g>
  );
}
