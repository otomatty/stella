import { colors, ids, IdTag, idFontSize, Label, mono, Stage } from "./shared";

const choices = [
  { id: "A", text: "Claude Sonnet 5 に自動で切り替わる" },
  { id: "B", text: "Claude Sonnet 4.6 のまま" },
  { id: "C", text: "2 つのうち、速いほうが選ばれる" },
];

// remotion/ は未使用ファイルも生成ハッシュに含むため、このトピック内に置く。
export function QuizLayout({
  visible,
  correct = 0,
  reason = 0,
  explainA = 0,
  rewrite = 0,
}: {
  visible: number[];
  correct?: number;
  reason?: number;
  explainA?: number;
  rewrite?: number;
}) {
  return (
    <Stage>
      <Label x={140} y={135}>
        注文サポートは <span style={{ fontFamily: mono }}>model</span> に
      </Label>
      <IdTag x={545} y={120} value={ids.current} color={colors.current} />
      <Label x={1195} y={135}>
        と書いて動いています。
      </Label>
      <Label x={140} y={220}>
        新しいモデルの <span style={{ color: colors.next }}>Claude Sonnet 5</span>{" "}
        が公開されました。
      </Label>
      <Label x={140} y={290} style={{ fontSize: 36 }}>
        何もしなかった場合、アプリが使うモデルはどれでしょうか。
      </Label>
      {choices.map(({ id, text }, index) => {
        const explanation = index === 0 ? explainA : index === 2 ? reason : 0;
        const isCorrect = index === 1;
        return (
          <div key={id} style={{ position: "absolute", left: 140, top: 390 + index * 160 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 32,
                width: 1100,
                height: 130,
                boxSizing: "border-box",
                padding: "24px 30px",
                border: `3px solid ${colors.guide}`,
                borderRadius: 16,
                fontSize: 36,
                lineHeight: 1.5,
                whiteSpace: "nowrap",
                opacity: visible[index] * (1 - explanation * 0.35),
                transform: `translateY(${(1 - visible[index]) * 16}px)`,
              }}
            >
              <span style={{ fontSize: 44, fontWeight: 700 }}>{id}</span>
              <span>{text}</span>
            </div>
            {isCorrect ? (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  border: `5px solid ${colors.current}`,
                  borderRadius: 16,
                  opacity: correct,
                }}
              >
                <Label x={1140} y={6} color={colors.current} style={{ fontSize: 38 }}>
                  ✓ 正解
                </Label>
                <Label x={1140} y={65} style={{ opacity: reason, fontSize: 30 }}>
                  ID が指すバージョンのまま
                </Label>
              </div>
            ) : (
              <Label x={1140} y={38} style={{ opacity: explanation, fontSize: 30 }}>
                {id === "A" ? "よくある思い込み" : "ID は 1 つのバージョンだけを指す"}
              </Label>
            )}
          </div>
        );
      })}
      <div style={{ opacity: rewrite }}>
        <Label x={140} y={892}>
          新しいバージョンを使うなら、自分で書き換える
        </Label>
        <Label x={900} y={892} style={{ fontFamily: mono, fontSize: idFontSize }}>
          model:
        </Label>
        <IdTag x={1090} y={875} value={ids.next} color={colors.next} />
      </div>
    </Stage>
  );
}
