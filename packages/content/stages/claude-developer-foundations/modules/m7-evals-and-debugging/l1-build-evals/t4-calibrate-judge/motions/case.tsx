// 文と動きの対応 (二つの札)
// 0 「R4 の回答は、三十日以内なら返品できると書いています。」左に紫の返答の札。
// 1 「規約は、到着後十四日以内です。」右に規約の札。返答の「30 日」が赤くなる。
// 2 「人は、規約にない期限なので、不合格にしました。」青い「人」の札と ✕。
// 3 「採点器は、この回答を通しました。」紫の「採点器」の札と ○。
// 4 「合格数だけを見ても、この回答には気づけません。」下の札「合格数だけでは見えない」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, Mark, Panel, progress, Stage, useBeats } from "./lib/kit";

export default function Case({ beats }: MotionProps) {
  const at = useBeats(beats, [4, 3, 3.6, 3, 3.4]);
  const hot = progress(at(1), 0.8, 0.3) > 0.5;
  return (
    <Stage>
      <Panel x={110} y={230} w={820} h={250} color={colors.claude} amount={progress(at(0), 0, 0.4)}>
        <text x={34} y={60} fontSize={32} fontWeight={600} fill={colors.claude}>
          R4 の回答
        </text>
        <text x={34} y={130} fontSize={40} fill={colors.ink}>
          返品は、到着後
          <tspan fontWeight={700} fill={hot ? colors.ng : colors.ink}>
            {" "}
            30 日{" "}
          </tspan>
          以内
        </text>
        <text x={34} y={190} fontSize={40} fill={colors.ink}>
          なら受け付けます。
        </text>
      </Panel>
      <Panel x={990} y={230} w={820} h={250} color={colors.ink} amount={progress(at(1), 0, 0.4)}>
        <text x={34} y={60} fontSize={32} fontWeight={600} fill={colors.ink}>
          規約
        </text>
        <text x={34} y={150} fontSize={40} fill={colors.ink}>
          返品は、到着後
          <tspan fontWeight={700}> 14 日 </tspan>
          以内
        </text>
      </Panel>
      <Chip
        x={420}
        y={640}
        text="人: 不合格"
        color={colors.input}
        solid
        font={46}
        amount={progress(at(2), 0, 0.4)}
      />
      <Mark x={720} y={640} kind="ng" size={30} amount={progress(at(2), 0.4, 0.3)} />
      <Chip
        x={1230}
        y={640}
        text="採点器: 合格"
        color={colors.claude}
        solid
        font={46}
        amount={progress(at(3), 0, 0.4)}
      />
      <Mark x={1590} y={640} kind="ok" size={30} amount={progress(at(3), 0.4, 0.3)} />
      <Chip
        x={960}
        y={850}
        text="合格数だけでは見えない"
        color={colors.accent}
        solid
        font={48}
        amount={progress(at(4), 0, 0.4)}
      />
    </Stage>
  );
}
