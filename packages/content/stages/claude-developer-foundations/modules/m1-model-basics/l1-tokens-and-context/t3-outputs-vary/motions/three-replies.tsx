import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Badge,
  CaptureCrop,
  ChatTitle,
  colors,
  pink,
  progress,
  promptCrop,
  replyCrops,
  Stage,
  useBeats,
} from "./lib/shared";

const promptScale = 0.95;
const replyScale = 1.05;
const replyTop = promptCrop[3] * promptScale + 12;
const rowGap = 32;
const rows = replyCrops.map(
  (_, index) =>
    110 +
    replyCrops
      .slice(0, index)
      .reduce((height, crop) => height + replyTop + crop[3] * replyScale + rowGap, 0),
);
const commonParts = ["注文番号を聞く", "確認でき次第連絡する"];

export default function ThreeReplies({ beats }: MotionProps) {
  const at = useBeats(beats);
  const common = progress(at(2));
  const differences = progress(at(4));
  return (
    <Stage>
      {rows.map((top, index) => {
        // 各回で題→依頼文と返信の順に現す。
        const time = at(index === 2 ? 1 : 0);
        const delay = index === 1 ? 1.2 : 0;
        const title = progress(time, delay, 0.4);
        const content = progress(time, delay + 0.5, 0.5);
        return (
          <div key={colors[index]} style={{ position: "absolute", left: 130, top }}>
            <div style={{ opacity: title }}>
              <Badge index={index} />
              <div style={{ position: "absolute", left: 170, top: 0 }}>
                <ChatTitle index={index} />
              </div>
            </div>
            <div style={{ opacity: content }}>
              <div style={{ position: "absolute", left: 630, top: 0 }}>
                <CaptureCrop index={index} prompt scale={promptScale} />
              </div>
              <div style={{ position: "absolute", left: 170, top: replyTop }}>
                <CaptureCrop index={index} scale={replyScale} highlight={differences} />
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: 1360,
                top: replyTop,
                height: replyCrops[index][3] * replyScale,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                justifyContent: "center",
                gap: 8,
                fontSize: 26,
                lineHeight: "32px",
                color: colors[index],
                opacity: common,
                whiteSpace: "nowrap",
              }}
            >
              <div>
                {commonParts.map((part) => (
                  <div key={part}>✓ {part}</div>
                ))}
              </div>
              {index === 2 && (
                <div
                  style={{
                    padding: "0 12px",
                    border: "3px solid " + pink,
                    borderRadius: 10,
                    fontSize: 28,
                    lineHeight: "32px",
                    whiteSpace: "nowrap",
                    opacity: progress(at(5)),
                  }}
                >
                  おわびなし
                </div>
              )}
            </div>
          </div>
        );
      })}
    </Stage>
  );
}
