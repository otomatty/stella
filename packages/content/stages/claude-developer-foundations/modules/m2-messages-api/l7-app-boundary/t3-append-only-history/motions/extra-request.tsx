// 文と動きの対応 (左に保存された履歴の枠、右に届いた依頼)
// 0 「利用者 U17 との会話の履歴が、保存されています。」枠「U17 の履歴」が出る。
// 1 「最初の依頼と、Claude の応答の、2 つが入っています。」青と黒の札が枠に入る。
// 2 「ここに、受付に寄る、と加えてという依頼が届きました。」右に青い点線の札。
// 3 「この依頼を、続きの発言として履歴に残したいと思います。」札から枠へ向かうピンクの矢印。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors, QuestionMark } from "./lib/parts";
import { A1, MsgCard, Shelf, U1, U2 } from "./lib/history";
import { progress, Stage, useBeats } from "./lib/shared";

export default function ExtraRequest({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Shelf x={520} y={500} w={820} h={440} label="U17 の履歴" amount={progress(at(0), 0, 0.5)} />
      <MsgCard msg={U1} x={520} y={470} amount={progress(at(1), 0, 0.4)} />
      <MsgCard msg={A1} x={520} y={600} amount={progress(at(1), 0.5, 0.4)} />
      <MsgCard msg={U2} x={1470} y={470} w={620} dashed amount={progress(at(2), 0, 0.5)} />
      <Arrow
        from={{ x: 1470, y: 540 }}
        to={{ x: 1000, y: 700 }}
        color={colors.accent}
        draw={progress(at(3), 0, 0.5)}
        width={6}
      />
      <QuestionMark x={1470} y={760} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
