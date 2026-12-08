// 文と動きの対応 (左に Claude Code の窓、右に自作アプリの窓)
// 0 「チームは、返品の連絡文の決まりを CLAUDE.md に書いています。」左の窓に紫の CLAUDE.md の札。
// 1 「Claude Code で試すと、先頭に注文番号が付きます。」連絡文の札に ○。
// 2 「同じ決まりを、自作の Messages API のアプリでも使いたいと思います。」右の窓 (点線) が出る。
// 3 「決まりは、どこで渡せばよいでしょうか。」右の窓にピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { OUT, RULE } from "./lib/code-lines";
import { Browser, Card, colors, EditorWin, Mark, QuestionMark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function RuleWorks({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <EditorWin
        x={480}
        y={520}
        w={800}
        h={660}
        title="Claude Code"
        amount={progress(at(0), 0, 0.5)}
      >
        <Card
          x={0}
          y={-120}
          w={560}
          font={32}
          color={colors.system}
          label="CLAUDE.md"
          lines={RULE}
          amount={progress(at(0), 0.3, 0.4)}
        />
        <Card
          x={0}
          y={140}
          w={560}
          font={32}
          color={colors.ink}
          label="連絡文"
          lines={OUT}
          amount={progress(at(1), 0, 0.4)}
        />
        <Mark x={330} y={140} ok amount={progress(at(1), 0.3, 0.3)} size={28} />
      </EditorWin>
      <Browser
        x={1440}
        y={520}
        w={800}
        h={660}
        title="自作アプリ"
        dashed
        amount={progress(at(2), 0, 0.5)}
      >
        <QuestionMark x={0} y={90} amount={progress(at(3), 0, 0.4)} />
      </Browser>
    </Stage>
  );
}
