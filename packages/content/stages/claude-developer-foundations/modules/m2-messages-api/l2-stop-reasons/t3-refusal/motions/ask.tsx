// 文と動きの対応 (左に利用者、右に Claude の席)
// 0 「利用者が、注文サポートに問い合わせを送りました。」スマホに青い吹き出し。青い封筒が席へ飛ぶ。
// 1 「受け取った Claude は、この問い合わせに応答できませんでした。」ロボットが読む。中身の無い空の封筒が戻り、画面は変わらない。
// 2 「利用者の画面には、応答できなかったことを伝えたいと思います。」スマホにピンク点線の吹き出し。
// 3 「エラーの表示とは分けて、伝えたいのです。」上に「応答できなかった」と「エラー」の札を並べる。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { ClaudeDesk, Chip, colors, Envelope, Learner, QuestionMark, TABLE_Y } from "./lib/parts";
import { Appear, flight, progress, Stage, useBeats } from "./lib/shared";
import { useCurrentFrame, useVideoConfig } from "remotion";

export default function Ask({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 4.6, 3.2, 3.0, 1.6]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  const fly = progress(at(0), 1.0, 1.4);
  const go = flight({ x: 760, y: 640 }, { x: 1040, y: 690 }, fly, 150);
  const back = progress(at(1), 1.6, 1.4);
  const ret = flight({ x: 1040, y: 650 }, { x: 760, y: 640 }, back, 130);
  const reading = progress(at(1), 0.2, 0.5);
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Learner ask={progress(at(0), 0.3, 0.4)} notice={progress(at(2), 0.1, 0.5)} />
        </g>
      </Appear>
      <Appear x={1350} y={TABLE_Y} amount={progress(at(0), 0.2, 0.5)}>
        <ClaudeDesk time={time} reading={reading} />
      </Appear>
      {at(0) >= 1 && at(1) < 1.6 ? (
        <g transform={`translate(${go.x} ${go.y}) rotate(${go.angle})`}>
          <Appear amount={progress(at(0), 1.0, 0.3)} opacity={1 - progress(at(1), 0.2, 0.4)}>
            <Envelope kind="ask" />
          </Appear>
        </g>
      ) : null}
      {at(1) >= 1.6 ? (
        <g transform={`translate(${ret.x} ${ret.y}) rotate(${ret.angle})`}>
          <Appear amount={progress(at(1), 1.6, 0.3)} opacity={1 - progress(at(1), 2.7, 0.4)}>
            <Envelope kind="empty" />
          </Appear>
        </g>
      ) : null}
      <Chip
        x={1180}
        y={170}
        text="応答できなかった"
        color={colors.accent}
        amount={progress(at(3), 0, 0.4)}
      />
      <Appear x={1420} y={170} amount={progress(at(3), 0.4, 0.3)}>
        <text textAnchor="middle" y={22} fontSize={64} fontWeight={700} fill={colors.ink}>
          ≠
        </text>
      </Appear>
      <Chip
        x={1620}
        y={170}
        text="エラー"
        color={colors.error}
        solid
        amount={progress(at(3), 0.7, 0.4)}
      />
      <QuestionMark x={830} y={420} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
