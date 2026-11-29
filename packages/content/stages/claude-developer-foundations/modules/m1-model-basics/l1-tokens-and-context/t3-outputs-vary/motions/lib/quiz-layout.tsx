import { colors, Stage } from "./shared";

const choices = [
  { id: "A", text: "良い返信が出たので、そのまま本番に出す" },
  { id: "B", text: "temperature を 0 にして、もう 1 回試す" },
  { id: "C", text: "同じ入力を何回も送り、条件を満たした割合で決める" },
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
          top: 155,
          fontSize: 34,
          lineHeight: 1.5,
          whiteSpace: "nowrap",
        }}
      >
        指示に「必ずおわびを入れる」と足して 1 回試すと、おわびの入った返信が出ました。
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
                fontSize: 38,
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
                {index === 0 ? (
                  "たまたまかもしれない"
                ) : (
                  <>
                    変えられない・
                    <br />
                    確率が変わるだけ
                  </>
                )}
              </div>
            )}
          </div>
        );
      })}
    </Stage>
  );
}
