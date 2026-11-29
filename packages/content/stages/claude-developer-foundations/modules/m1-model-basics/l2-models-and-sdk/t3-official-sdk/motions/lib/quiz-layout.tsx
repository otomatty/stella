import { Attempts } from "./attempts";
import { colors, Label, Stage } from "./shared";

const choices = [
  { id: "A", text: "1 回" },
  { id: "B", text: "2 回" },
  { id: "C", text: "3 回" },
];

// t1-model-id の QuizLayout をこのトピックへ写し、設問と図を差し替えた。
// 他トピックや remotion の問題部品への実行時依存を持たせない。
export function QuizLayout({
  visible,
  correct = 0,
  reason = 0,
  total = 0,
  explainB = 0,
}: {
  visible: number[];
  correct?: number;
  reason?: number;
  total?: number;
  explainB?: number;
}) {
  return (
    <Stage>
      <Label x={140} y={135}>
        注文サポートは SDK を設定を変えずに使っています。
      </Label>
      <Label x={140} y={200}>
        API から、サーバー側のエラーが続けて返りました。
      </Label>
      <Label x={140} y={290} style={{ fontSize: 34 }}>
        この 1 つのリクエストのために、SDK が API に送る回数は、
      </Label>
      <Label x={140} y={345} style={{ fontSize: 34 }}>
        最大で何回でしょうか。
      </Label>
      {choices.map(({ id, text }, index) => {
        const explanation = id === "A" ? reason : id === "B" ? explainB : 0;
        return (
          <div key={id} style={{ position: "absolute", left: 140, top: 440 + index * 150 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 48,
                width: 420,
                height: 110,
                boxSizing: "border-box",
                padding: "20px 30px",
                border: `3px solid ${colors.guide}`,
                borderRadius: 12,
                fontSize: 38,
                lineHeight: 1.5,
                whiteSpace: "nowrap",
                opacity: visible[index] * (1 - explanation * 0.35),
                transform: `translateY(${(1 - visible[index]) * 16}px)`,
              }}
            >
              <span style={{ fontSize: 44, fontWeight: 700 }}>{id}</span>
              <span>{text}</span>
            </div>
            {id === "C" ? (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  border: `5px solid ${colors.success}`,
                  borderRadius: 12,
                  opacity: correct,
                }}
              >
                <Label x={460} y={28} color={colors.success} style={{ fontSize: 34 }}>
                  ✓ 正解
                </Label>
              </div>
            ) : (
              <Label x={460} y={28} style={{ opacity: explanation, fontSize: 28 }}>
                {id === "A" ? "既定では送り直す" : "送り直しの回数だけを数えた"}
              </Label>
            )}
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 1040,
          top: 660,
          opacity: reason,
          transform: "scale(0.75)",
          transformOrigin: "top left",
        }}
      >
        <Attempts firstTime={10} retryTime={10} hideLastResult bracket={1} waits={1} />
      </div>
      <Label x={1040} y={585} color={colors.success} style={{ opacity: total, fontSize: 30 }}>
        最初の 1 回 ＋ 送り直し 2 回 ＝ 3 回
      </Label>
    </Stage>
  );
}
