// 文と動きの対応 (左に共有の確認ルールと個人の許可ルールの段、右に選択肢)
// 0 「共有の設定は、git push を確認するルールにしています。」確認の段が出て、ルールが入る。
// 1 「個人の設定は、git push origin main を許可しています。」許可の段が出て、ルールが入る。
// 2 「git push origin main を頼むと、どうなるでしょうか。」命令の札と、選択肢 A・B・C が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CommandTag, Gates } from "./lib/gates";
import { Choices } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";
import { ITEMS } from "./lib/quiz-items";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [2.4, 2.4, 2.2]);
  return (
    <Stage>
      <Gates
        cx={560}
        w={900}
        rules={["", "Bash(git push *)", "Bash(git push origin main)"]}
        amounts={[0, progress(at(0), 0, 0.5), progress(at(1), 0, 0.5)]}
        link={progress(at(1), 0.4, 0.4)}
      />
      <CommandTag text="git push origin main" x={560} amount={progress(at(2), 0, 0.5)} />
      <Choices
        items={ITEMS}
        amounts={[0, 1, 2].map((i) => progress(at(2), 0.3 + i * 0.55, 0.4))}
        answerIndex={1}
      />
    </Stage>
  );
}
