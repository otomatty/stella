import { colors, Stage } from "./shared";

const choices = [
  { id: "A", text: "返信の上限 (max_tokens) を小さくして送り直す" },
  { id: "B", text: "同じ内容を、時間をおいて送り直す" },
  { id: "C", text: "古い会話や資料を減らし、送る前にトークンを数える" },
];

export function QuizLayout({
  visible,
  correct = 0,
  explainA = 0,
  explainB = 0,
}: {
  visible: number[];
  correct?: number;
  explainA?: number;
  explainB?: number;
}) {
  return (
    <Stage>
      <div
        style={{
          position: "absolute",
          left: 160,
          top: 120,
          fontSize: 34,
          lineHeight: 1.5,
          whiteSpace: "nowrap",
        }}
      >
        長く続いた会話に配送規約の PDF を足して送ると、
        <br />
        「prompt is too long」のエラーが返りました。
        <br />
        次にすることとして、適切なのはどれでしょうか。
      </div>
      {choices.map(({ id, text }, index) => {
        const explain = index === 0 ? explainA : index === 1 ? explainB : 0;
        return (
          <div key={id} style={{ position: "absolute", left: 160, top: 345 + index * 190 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 28,
                width: 1260,
                height: 155,
                boxSizing: "border-box",
                padding: "24px 30px",
                border: "3px solid #DDDDE2",
                borderRadius: 20,
                fontSize: 34,
                whiteSpace: "nowrap",
                lineHeight: 1.5,
                opacity: visible[index] * (1 - explain * 0.35),
                transform: `translateY(${(1 - visible[index]) * 20}px)`,
              }}
            >
              <span style={{ fontSize: 48, fontWeight: 700, color: colors[0] }}>{id}</span>
              <span>{text}</span>
            </div>
            {index === 2 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  border: `5px solid ${colors[0]}`,
                  borderRadius: 20,
                  opacity: correct,
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: 1300,
                    top: 36,
                    width: 200,
                    whiteSpace: "nowrap",
                    fontSize: 44,
                    color: colors[0],
                  }}
                >
                  ✓ 正解
                </span>
              </div>
            )}
            {index !== 2 && (
              <div
                style={{
                  position: "absolute",
                  left: 1300,
                  top: 5,
                  width: 400,
                  fontSize: 32,
                  lineHeight: 1.5,
                  whiteSpace: "nowrap",
                  opacity: explain,
                }}
              >
                {index === 0 ? "入力は減らない" : "同じ入力は同じエラー"}
              </div>
            )}
          </div>
        );
      })}
    </Stage>
  );
}
