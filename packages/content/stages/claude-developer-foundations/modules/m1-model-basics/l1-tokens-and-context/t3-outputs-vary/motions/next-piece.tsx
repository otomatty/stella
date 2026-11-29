import type { MotionProps } from "../../../../../../../remotion/motions";
import { CandidateBars, colors, progress, Stage, useBeats } from "./lib/shared";

const tokens = ["注文", "した", "本", "が", "まだ", "届き", "ません"];
const steps = ["1 トークン化", "2 予測", "3 サンプリング"];
const continuations = [
  ["注文", "相談", "質問"],
  ["の", "を", "は"],
  ["件", "商品", "配送"],
  ["で", "は", "も"],
] as const;

export default function NextPiece({ beats }: MotionProps) {
  const at = useBeats(beats);
  const predict = progress(at(1));
  const sample = progress(at(2));
  // term の文は beats に入らない。用語の表示中は選んだ状態を保つ。
  const repeat = progress(at(3));
  const branch = progress(at(5));
  // 現在のコマから往復を求め、枝分かれの説明が始まったら止める。
  const loopTime = Math.max(0, at(3) - Math.max(0, at(5)));
  const cycle = (loopTime % 2) / 2;
  const tokenIndex = Math.min(continuations.length - 1, Math.floor(loopTime / 2));
  const candidates = repeat > 0 ? continuations[tokenIndex] : undefined;
  const selected = sample > 0 && (repeat === 0 || cycle >= 0.5);
  const completed = Math.min(continuations.length, Math.floor(loopTime / 2) + (selected ? 1 : 0));
  const reply = `ご${continuations
    .slice(0, completed)
    .map(([token]) => token)
    .join("")}`;
  return (
    <Stage>
      {steps.map((step, index) => (
        <div
          key={step}
          style={{
            position: "absolute",
            left: 130 + index * 580,
            top: 160,
            width: 480,
            height: 330,
            padding: 28,
            boxSizing: "border-box",
            border: `3px solid ${index === 1 && repeat > 0 && cycle < 0.5 ? colors[1] : "#DDDDE2"}`,
            borderRadius: 20,
            opacity: index === 0 ? 1 : index === 1 ? predict : sample,
          }}
        >
          <div style={{ fontSize: 40, fontWeight: 700 }}>{step}</div>
          {index === 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 36 }}>
              {tokens.map((token, i) => (
                <span
                  key={token}
                  style={{
                    padding: "8px 12px",
                    border: "2px solid #DDDDE2",
                    borderRadius: 10,
                    fontSize: 32,
                    opacity: progress(at(0), i * 0.1),
                    transform: `translateX(${(1 - progress(at(0), i * 0.1)) * -12}px)`,
                  }}
                >
                  {token}
                </span>
              ))}
            </div>
          )}
          {index === 1 && (
            <div style={{ marginTop: 20 }}>
              <CandidateBars candidates={candidates} selected={selected ? 0 : -1} />
            </div>
          )}
          {index === 2 && (
            <div style={{ marginTop: 32, fontSize: 34 }}>
              確率に従って 1 つ選ぶ
              <div
                style={{
                  marginTop: 24,
                  width: 80,
                  padding: 14,
                  textAlign: "center",
                  border: `4px solid ${colors[1]}`,
                  borderRadius: 12,
                  opacity: selected ? 1 : 0.2,
                }}
              >
                {candidates?.[0] ?? "ご"}
              </div>
            </div>
          )}
        </div>
      ))}
      <svg width={1920} height={960} style={{ position: "absolute", inset: 0 }}>
        <g fill="none" stroke={colors[2]} strokeWidth={4}>
          <path d="M620 320 H690 L676 308 M690 320 L676 332" opacity={predict} />
          <path d="M1200 320 H1270 L1256 308 M1270 320 L1256 332" opacity={sample} />
          <path d="M1520 500 V544 H940 V500 M928 514 L940 500 L952 514" opacity={repeat} />
        </g>
        <circle
          cx={cycle < 0.5 ? 940 + cycle * 1160 : 1520 - (cycle - 0.5) * 1160}
          cy={cycle < 0.5 ? 320 : 544}
          r={9}
          fill={colors[1]}
          opacity={repeat * (1 - branch)}
        />
        <g opacity={branch}>
          <text x={130} y={744} fontSize={38} fill="#0E0E10">
            同じ入力
          </text>
          <path d="M320 730 H400 V630 H490" fill="none" stroke={colors[0]} strokeWidth={4} />
          <path d="M400 730 V800 H490" fill="none" stroke={colors[2]} strokeWidth={4} />
          <text x={520} y={642} fontSize={38} fill={colors[0]}>
            ご注文の件で
          </text>
          <text x={860} y={642} fontSize={32} fill={colors[0]}>
            1 回目
          </text>
          <text x={520} y={812} fontSize={38} fill={colors[2]}>
            お問い合わせいただき
          </text>
          <text x={520} y={866} fontSize={28} fill={colors[2]}>
            2・3 回目の最初の文は同じ
          </text>
          {[
            { index: 1, y: 730, text: "ご注文の商品が" },
            { index: 2, y: 860, text: "ご注文の配送状況を" },
          ].map(({ index, y, text }) => (
            <g key={text} opacity={progress(at(6), (index - 1) * 0.3)}>
              <path
                d={"M970 800 H1050 V" + y + " H1130"}
                fill="none"
                stroke={colors[index]}
                strokeWidth={4}
              />
              <text x={1160} y={y + 12} fontSize={38} fill={colors[index]}>
                {text}
              </text>
              <text x={1600} y={y + 12} fontSize={32} fill={colors[index]}>
                {index + 1} 回目
              </text>
            </g>
          ))}
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          left: 710,
          top: 690,
          fontSize: 44,
          color: colors[1],
          opacity: repeat * (1 - branch),
        }}
      >
        返信：{reply}
      </div>
      <div
        style={{
          position: "absolute",
          left: 1030,
          top: 500,
          fontSize: 30,
          lineHeight: "36px",
          whiteSpace: "nowrap",
          opacity: repeat,
        }}
      >
        また次を予測して選ぶ
      </div>
      <div
        style={{
          position: "absolute",
          right: 130,
          top: 910,
          fontSize: 30,
          color: colors[2],
          whiteSpace: "nowrap",
        }}
      >
        図は簡略化しています
      </div>
    </Stage>
  );
}
