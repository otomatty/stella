import type { MotionProps } from "../../../../../../../remotion/motions";
import { progress, Stage, useBeats } from "./lib/shared";
import { Block, Frame, Label, Note, Ruler } from "./lib/window-parts";

export default function Window({ beats }: MotionProps) {
  const at = useBeats(beats);
  const instruction = progress(at(2));
  const history = progress(at(2), 0.6);
  // 通常の文 4 は定義の前半。term の文は beats に入らず、次の通常文は 5。
  // 返信は文 3 の読み終わりまでに完成させ、用語の表示中は動かさない。
  const writeSeconds = Math.min(2.4, Math.max(0.1, beats[3].end - beats[3].start));
  return (
    <Stage>
      <Label x={180} y={160} size={40}>
        注文サポート
      </Label>
      <Frame y={370} height={190}>
        <Block
          name="会話"
          x={16 + 212 * instruction + 302 * history}
          y={16}
          width={250}
          height={158}
          detail="注文が届きません"
          opacity={progress(at(0))}
        />
        {/* 問い合わせを右へ押してできた場所だけに、左のかたまりを出す。 */}
        <div
          style={{
            position: "absolute",
            left: 16,
            top: 16,
            width: 200,
            height: 158,
            clipPath: `inset(0 ${(1 - instruction) * 100}% 0 0)`,
            opacity: instruction,
          }}
        >
          <Block name="指示" x={0} y={0} width={200} height={158} detail="店の決まり" />
        </div>
        <div
          style={{
            position: "absolute",
            left: 228,
            top: 16,
            width: 290,
            height: 158,
            clipPath: `inset(0 ${(1 - history) * 100}% 0 0)`,
            opacity: history,
          }}
        >
          <Block name="会話" x={0} y={0} width={290} height={158} detail="これまでの会話" />
        </div>
        <Block
          name="資料"
          x={792}
          width={300}
          height={158}
          detail="注文の記録"
          opacity={progress(at(2), 1.2)}
        />
        <Block
          name="返信"
          x={1104}
          width={440}
          height={158}
          detail="出力"
          dashed
          fill={progress(at(3), 0, writeSeconds)}
          opacity={progress(at(3), 0, 0.25)}
        />
      </Frame>
      <Label x={180} y={280} opacity={progress(at(1))}>
        問い合わせの文だけではない
      </Label>
      <Ruler y={630} opacity={progress(at(5))} capacity={at(6) >= 0} />
      <Note />
    </Stage>
  );
}
