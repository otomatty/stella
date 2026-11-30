import { EnvironmentTag, hardcodedClient, plainClient } from "./key-parts";
import { Arrow, CodeLine, colors, Label, Lines, Stage } from "./shared";

const choices = [
  { id: "A", text: "キーの行を消すコミットを足す" },
  { id: "B", text: "リポジトリを非公開にする" },
  { id: "C", text: "キーを削除して、新しいキーに替える" },
];

// t3-official-sdk の問題部品の組み方を、このトピック内に写して使う。
export function QuizLayout({
  visible,
  correct = 0,
  reason = 0,
  fix = 0,
  environment = 0,
}: {
  visible: number[];
  correct?: number;
  reason?: number;
  fix?: number;
  environment?: number;
}) {
  return (
    <Stage>
      <Label x={140} y={135}>
        注文サポートの公開リポジトリで、
      </Label>
      <Label x={140} y={190}>
        キーを文字列のまま書いたコミットが見つかりました。
      </Label>
      <Label x={140} y={280} style={{ fontSize: 34 }}>
        最初にやることは、どれでしょうか。
      </Label>
      {choices.map(({ id, text }, index) => {
        const explanation = id === "C" ? 0 : reason;
        return (
          <div key={id} style={{ position: "absolute", left: 140, top: 380 + index * 130 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 48,
                width: 1040,
                height: 104,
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
                <Label x={1080} y={28} color={colors.success} style={{ fontSize: 34 }}>
                  ✓ 正解
                </Label>
              </div>
            ) : (
              <Label x={1080} y={28} style={{ opacity: explanation, fontSize: 28 }}>
                読まれたキーは使えるまま
              </Label>
            )}
          </div>
        );
      })}
      <div style={{ opacity: fix }}>
        <CodeLine x={140} y={780} style={{ opacity: 0.4, textDecoration: "line-through" }}>
          {hardcodedClient}
        </CodeLine>
        <Lines>
          <Arrow x1={880} y1={795} x2={960} y2={795} color={colors.success} />
        </Lines>
        <CodeLine x={1000} y={780}>
          {plainClient}
        </CodeLine>
      </div>
      <div
        style={{
          position: "absolute",
          left: 1000,
          top: 832,
          opacity: environment,
          transform: "scale(0.75)",
          transformOrigin: "top left",
        }}
      >
        <EnvironmentTag x={0} y={0} highlight={1} />
      </div>
    </Stage>
  );
}
