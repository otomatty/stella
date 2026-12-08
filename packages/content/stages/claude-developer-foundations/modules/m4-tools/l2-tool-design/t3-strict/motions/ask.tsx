// 文と動きの対応 (左に利用者、右に Claude の席。机の上にツールの札)
// 0 「利用者が、注文サポートに問い合わせました。」利用者と Claude の席が出て、青い吹き出しに問い合わせ。
// 1 「Claude は、get_order_status に渡す入力を作ります。」入力の札 { "order_id": "A-1042" } が出る。
// 2 「アプリは、order_id を文字列として受け取る前提です。」机の上のツールの札の下に「order_id は文字列」。
// 3 「届く入力を、定義どおりの形にしたいと思います。」入力の札に緑の枠。
// 4 「どうすればよいでしょうか。」入力の札の上にピンクの「?」。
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
  const at = useBeats(beats, [2.8, 3.4, 3.8, 3.8, 1.8]);
  const time = useTime();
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
        y={500}
        width={470}
        font={26}
        rows={[{ text: '{ "order_id": "A-1042" }' }]}
        amount={progress(at(1), 0.2, 0.4)}
        state={at(3) > 0.3 ? "ok" : "none"}
      />
      <Chip
        x={1010}
        y={810}
        text="order_id は文字列"
        color={colors.user}
        font={28}
        amount={progress(at(2), 0.2, 0.4)}
      />
      <QuestionMark x={1040} y={420} amount={progress(at(4), 0, 0.4)} size={130} />
    </Stage>
  );
}
