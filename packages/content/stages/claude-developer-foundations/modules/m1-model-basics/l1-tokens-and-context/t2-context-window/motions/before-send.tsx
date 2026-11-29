import type { MotionProps } from "../../../../../../../remotion/motions";
import { progress, Stage, useBeats } from "./lib/shared";
import { Block, error, Frame, ink, Label, Note } from "./lib/window-parts";

const left = 230;
const right = 1090;
const top = 340;
const width = 650;

export default function BeforeSend({ beats }: MotionProps) {
  const at = useBeats(beats);
  // 指示の上を通って外へ退き、外れた会話を最後まで残す。
  const lift = progress(at(0), 0.4, 0.4);
  const leave = progress(at(0), 0.8, 0.6);
  const land = progress(at(0), 1.4, 0.5);
  const shift = progress(at(0), 0.8, 0.8);
  const faded = progress(at(0), 0.4, 0.6);
  const input = progress(at(2), 0, 0.4);
  const count = progress(at(2), 0.4, 1.6);
  // 数える目盛りが消えてから、その上へ古い会話を退かせる。
  const ruler = input * (1 - progress(at(3), 0, 0.25));
  const remove = progress(at(3), 0.35, 0.7);
  const compact = progress(at(3), 1.05, 0.8);
  return (
    <Stage>
      <Label x={left} y={170} size={40}>
        チャットの画面
      </Label>
      <Label x={right} y={170} size={40}>
        API を使うアプリ
      </Label>
      <Frame x={left} y={top} width={width}>
        <Block name="指示" x={16} width={110} />
        <Block
          name="会話"
          x={138 - 300 * leave}
          y={16 - 116 * lift + 116 * land}
          width={110}
          detail="古い"
          opacity={1 - 0.7 * faded}
          dashed={lift > 0}
          fill={1 - faded}
        />
        <Block name="会話" x={260 - 122 * shift} width={110} />
        <Block name="会話" x={382 - 122 * shift} width={110} />
        <Block name="返信" x={504 - 122 * shift} width={110} />
        <Block
          name="会話"
          x={670 - 166 * shift}
          width={130}
          detail="新しい"
          opacity={progress(at(0), 0.2, 0.3)}
        />
      </Frame>
      <Label x={left} y={530} opacity={land}>
        古いやり取りが外れる
      </Label>
      <Label x={left} y={590} opacity={progress(at(1))}>
        警告が出るとは限らない
      </Label>

      {/* 左の説明中は右の枠だけを薄く出し、入力も目盛りも動かさない。 */}
      <Frame x={right} y={top} width={width} opacity={0.15 + 0.85 * input} />
      <div style={{ position: "absolute", left: right, top, opacity: input }}>
        <Block name="指示" x={16} width={110} />
        <Block
          name="会話"
          x={138}
          y={16 - 116 * remove}
          width={110}
          detail="古い"
          opacity={1 - 0.7 * remove}
          dashed={remove > 0}
          fill={1 - remove}
        />
        <Block name="会話" x={260 - 122 * compact} width={190} />
        <Block name="資料" x={462 - 122 * compact} width={290} />
      </div>
      <div style={{ position: "absolute", left: right + 16, top: 310, width: 736, opacity: ruler }}>
        <div style={{ borderTop: `2px solid ${ink}` }} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((tick) => (
          <div
            key={tick}
            style={{
              position: "absolute",
              left: tick * 92,
              top: -10,
              height: 20,
              borderLeft: `2px solid ${ink}`,
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            left: count * 736 - 5,
            top: -5,
            width: 10,
            height: 10,
            borderRadius: 5,
            background: ink,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: right + width - 2,
          top: top - 14,
          height: 168,
          borderLeft: `4px solid ${error}`,
          opacity: input,
        }}
      />
      <Label x={right + width - 130} y={490} size={26} color={error} opacity={input}>
        枠の上限
      </Label>
      <Label x={right} y={530} opacity={input}>
        送る前にトークンを数える
      </Label>
      <Label x={right} y={590} opacity={compact}>
        減らしてから送る
      </Label>
      <Note />
    </Stage>
  );
}
