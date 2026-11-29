import type { MotionProps } from "../../../../../../../remotion/motions";
import { progress, Stage, useBeats } from "./lib/shared";
import { Block, Frame, ink, Label, Note } from "./lib/window-parts";

export default function Grows({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Label x={180} y={105} size={40}>
        注文サポート
      </Label>
      {[0, 1, 2].map((turn) => {
        const top = 235 + turn * 220;
        const move = progress(at(turn), 0.2, 0.9);
        const count = turn * 2 + 1;
        const end = 208 + (count + 1) * 192 - 12;
        return (
          <div key={turn}>
            <Label x={60} y={top + 44} size={28} opacity={progress(at(turn))}>
              {turn + 1} 回目
            </Label>
            <Frame y={top} opacity={progress(at(turn))}>
              <Block name="指示" x={16} width={180} />
              {[0, 1, 2, 3, 4].slice(0, count).map((index) => {
                // 前の回の返信を同じ位置から下段へ写し、次の入力の「会話」に変える。
                const carriedReply = turn > 0 && index === count - 2;
                const currentQuestion = index === count - 1;
                const arrival = currentQuestion ? progress(at(turn), turn ? 1.2 : 0.4) : 1;
                return (
                  <Block
                    key={index}
                    name={carriedReply && move < 0.7 ? "返信" : "会話"}
                    x={208 + index * 192}
                    y={16 - (carriedReply ? 220 * (1 - move) : 0)}
                    width={180}
                    detail={
                      index % 2 === 0
                        ? `問い合わせ ${index / 2 + 1}`
                        : `${(index + 1) / 2} 回目の返信`
                    }
                    opacity={arrival}
                  />
                );
              })}
              <Block
                name="返信"
                x={208 + count * 192}
                width={180}
                opacity={progress(at(turn), turn ? 2 : 1)}
              />
              {turn === 2 && (
                <div
                  style={{
                    position: "absolute",
                    left: end + 12,
                    top: 16,
                    width: 1560 - 16 - end - 12,
                    height: 108,
                    border: "2px dashed #B7B7BE",
                    borderRadius: 10,
                    display: "grid",
                    placeItems: "center",
                    fontSize: 30,
                    color: ink,
                    whiteSpace: "nowrap",
                    opacity: progress(at(4)),
                  }}
                >
                  空き
                </div>
              )}
            </Frame>
          </div>
        );
      })}
      <Label x={180} y={840} opacity={progress(at(3))}>
        前のやり取りも、次の入力に含める
      </Label>
      <Note />
    </Stage>
  );
}
