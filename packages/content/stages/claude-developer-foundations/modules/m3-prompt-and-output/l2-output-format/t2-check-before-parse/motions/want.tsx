// 文と動きの対応 (左に利用者、右に届いた応答と読む処理)
// 0 「注文サポートは、受け取った応答を、そのまま JSON として読んでいます。」青い問い合わせが出て、応答の札 (end_turn) → 読む処理。
// 1 「ある日、長い問い合わせの応答で、読む処理が例外を出しました。」応答が途中で切れた札 (max_tokens) に変わり、読む処理が赤くなる。
// 2 「どんな応答が届いても、止まらずに扱いたいと思います。」読む処理の札をピンクで囲む。
// 3 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Customer } from "./lib/customer";
import { ParseBox, ResponseCard } from "./lib/flow";
import { Appear, Arrow, QuestionMark, Stage, colors, progress, useBeats } from "./lib/kit";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats, [3.6, 3.6, 3.2, 1.6]);
  const cut = progress(at(1), 0.2, 0.5);
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Customer ask={progress(at(0), 0.3, 0.4)} />
        </g>
      </Appear>
      <ResponseCard amount={progress(at(0), 0.8, 0.5)} cut={cut} reason={cut} />
      <Arrow
        from={{ x: 1400, y: 360 }}
        to={{ x: 1400, y: 510 }}
        color={colors.ink}
        draw={progress(at(0), 1.4, 0.5)}
        width={6}
      />
      <ParseBox
        y={620}
        amount={progress(at(0), 1.2, 0.5)}
        fail={progress(at(1), 1.0, 0.4)}
        frame={progress(at(2), 0.2, 0.4)}
      />
      <QuestionMark x={1790} y={640} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
