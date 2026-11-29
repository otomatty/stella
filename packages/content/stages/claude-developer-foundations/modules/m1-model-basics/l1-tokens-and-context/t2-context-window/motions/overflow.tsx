import type { MotionProps } from "../../../../../../../remotion/motions";
import { progress, Stage, useBeats } from "./lib/shared";
import { Block, error, Frame, Label, Note, palette } from "./lib/window-parts";

export default function Overflow({ beats }: MotionProps) {
  const at = useBeats(beats);
  const over = progress(at(1), 0, 1.2);
  const write = progress(at(3), 0.5, 2);
  return (
    <Stage>
      <Label x={180} y={100} size={40}>
        注文サポート
      </Label>
      <Label x={180} y={215}>
        入力だけで超える
      </Label>
      <Frame y={270}>
        <Block name="指示" x={16} width={180} opacity={progress(at(1))} />
        <Block name="会話" x={208} width={580} opacity={progress(at(1))} />
        <Block name="資料" x={800} width={720 + over * 150} opacity={progress(at(1))} />
        <div
          style={{
            position: "absolute",
            left: 1558,
            top: -14,
            height: 168,
            borderLeft: `6px solid ${error}`,
            opacity: over,
          }}
        />
      </Frame>
      <Label x={180} y={432} color={error} opacity={progress(at(1), 1.2)}>
        400 invalid_request_error　／　prompt is too long
      </Label>
      {/* 入力が枠を使い切るので、出力の待機欄は枠の外に空のまま残す。 */}
      <div
        style={{
          position: "absolute",
          left: 1370,
          top: 430,
          width: 370,
          height: 65,
          border: `3px dashed ${palette.返信}`,
          borderRadius: 10,
          opacity: progress(at(2)),
        }}
      >
        <Label x={16} y={8} color={palette.返信} size={26}>
          返信：作られない
        </Label>
      </div>
      <Label x={180} y={565}>
        返信を書いている途中で届く
      </Label>
      <Frame y={620}>
        <Block name="指示" x={16} width={180} opacity={progress(at(3))} />
        <Block name="会話" x={208} width={580} opacity={progress(at(3))} />
        <Block name="資料" x={800} width={300} opacity={progress(at(3))} />
        <Block name="返信" x={1112} width={444} dashed fill={write} opacity={progress(at(3))} />
        <div
          style={{
            position: "absolute",
            left: 1558,
            top: -14,
            height: 168,
            borderLeft: `6px solid ${error}`,
            opacity: progress(at(4)),
          }}
        />
      </Frame>
      <Label x={180} y={800} color={error} opacity={progress(at(4))}>
        stop_reason: model_context_window_exceeded
      </Label>
      <Note />
    </Stage>
  );
}
