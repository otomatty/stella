// 文と動きの対応 (左に利用者、右に Claude の席。机の上にツールの札)
// 0 「利用者が、注文サポートに問い合わせました。」利用者と Claude の席が出て、青い吹き出しに問い合わせ。机にツールの札。
// 1 「Claude は、get_order_status を呼んで、注文を調べます。」「ツールへの入力」の札が出る。
// 2 「調べたあと、利用者の画面に出す答えを作ります。」上に「利用者への答え」の札が出る。
// 3 「ツールへの入力も、最後の答えも、決まった形にしたいと思います。」2 枚の札が緑の枠になる。
// 4 「スキーマは、どこに書けばよいでしょうか。」2 枚の札の間にピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  ClaudeDesk,
  Chip,
  Learner,
  QuestionMark,
  Slip,
  Stage,
  colors,
  progress,
  useBeats,
  useTime,
} from "./lib/kit";

export default function Ask({ beats }: MotionProps) {
  const at = useBeats(beats, [2.8, 3.6, 3.4, 4.4, 2.4]);
  const time = useTime();
  const ok = at(3) > 0.3 ? "ok" : "none";
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner />
        </g>
      </Appear>
      <Chip
        x={480}
        y={100}
        text="A-1042 は今どこですか"
        color={colors.user}
        solid
        amount={progress(at(0), 0.5, 0.4)}
      />
      <Appear x={1350} y={780} amount={progress(at(0), 0.2, 0.5)}>
        <ClaudeDesk time={time} />
      </Appear>
      <Chip
        x={1010}
        y={700}
        text="get_order_status"
        color={colors.assistant}
        mono
        font={30}
        amount={progress(at(0), 0.8, 0.4)}
      />
      <Slip
        x={1040}
        y={540}
        width={470}
        font={26}
        title="ツールへの入力"
        rows={[{ text: '{ "order_id": "A-1042" }' }]}
        amount={progress(at(1), 0.3, 0.4)}
        state={ok}
      />
      <Slip
        x={1040}
        y={260}
        width={470}
        font={26}
        title="利用者への答え"
        rows={[{ text: '{ "status": "shipped" }' }]}
        amount={progress(at(2), 0.3, 0.4)}
        state={ok}
      />
      <QuestionMark x={1010} y={440} amount={progress(at(4), 0, 0.4)} size={110} />
    </Stage>
  );
}
