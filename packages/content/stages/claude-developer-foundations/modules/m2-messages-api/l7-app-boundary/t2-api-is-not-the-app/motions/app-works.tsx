// 文と動きの対応 (左に claude.ai の窓、右に自作アプリの窓)
// 0 「注文サポートの担当者が、claude.ai で引き継ぎメモを整えています。」左の窓と青い「いつもの形式で」。
// 1 「担当者と期限の見出しが付いた、読みやすいメモになります。」メモの札が出る。
// 2 「この整形を、自作の注文サポートのアプリでもやりたいと思います。」右の窓 (点線) が出る。
// 3 「アプリからは、いつもの形式でと送ってみます。」右の窓に青い「いつもの形式で」。
// 4 「同じメモが返ってくるでしょうか。」右の窓にピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { MEMO } from "./lib/code-lines";
import { Browser, Card, Chip, colors, QuestionMark } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

export default function AppWorks({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Browser x={480} y={500} w={800} h={620} title="claude.ai" amount={progress(at(0), 0, 0.5)}>
        <Chip
          x={0}
          y={-150}
          text="いつもの形式で"
          color={colors.user}
          solid
          amount={progress(at(0), 0.4, 0.4)}
        />
        <Card
          x={0}
          y={60}
          w={470}
          font={32}
          color={colors.ink}
          lines={MEMO}
          amount={progress(at(1), 0, 0.5)}
        />
      </Browser>
      <Browser
        x={1440}
        y={500}
        w={800}
        h={620}
        title="自作アプリ"
        dashed
        amount={progress(at(2), 0, 0.5)}
      >
        <Chip
          x={0}
          y={-150}
          text="いつもの形式で"
          color={colors.user}
          solid
          amount={progress(at(3), 0, 0.4)}
        />
        <QuestionMark x={0} y={110} amount={progress(at(4), 0, 0.4)} />
      </Browser>
    </Stage>
  );
}
