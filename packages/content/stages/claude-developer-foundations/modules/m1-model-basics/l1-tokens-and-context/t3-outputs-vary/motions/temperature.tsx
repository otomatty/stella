import type { MotionProps } from "../../../../../../../remotion/motions";
import { CandidateBars, colors, pink, progress, Stage, useBeats } from "./lib/shared";

export default function Temperature({ beats }: MotionProps) {
  const at = useBeats(beats);
  const lower = progress(at(1), 0, 1);
  const reset = progress(at(2), 0, 0.8);
  const locked = progress(at(3));
  const concentration = lower * (1 - reset);
  const knobX = 350 + 650 * (1 - concentration * 0.96);
  return (
    <Stage>
      <div style={{ position: "absolute", left: 220, top: 165, fontSize: 40 }}>
        {at(2) < 0 ? "以前は、ばらつきを調整" : "Claude 4.7 以降のモデル"}
      </div>
      <div style={{ position: "absolute", left: 350, top: 300, fontSize: 48 }}>temperature</div>
      <div style={{ position: "absolute", left: 1230, top: 250, fontSize: 36 }}>候補の確率</div>
      <div style={{ position: "absolute", left: 1230, top: 320 }}>
        <CandidateBars concentration={concentration} />
      </div>
      <svg width={1920} height={960} style={{ position: "absolute", inset: 0 }}>
        <path d="M350 460 H1000" stroke="#DDDDE2" strokeWidth={12} strokeLinecap="round" />
        {[0, 0.25, 0.5, 0.75, 1].map((value) => (
          <path
            key={value}
            d={`M${350 + value * 650} 442 V478`}
            stroke={colors[2]}
            strokeWidth={3}
          />
        ))}
        <circle cx={knobX} cy={460} r={24} fill={colors[1]} />
        <text x={350} y={530} fontSize={40} textAnchor="middle">
          0
        </text>
        <text x={1000} y={530} fontSize={40} textAnchor="middle">
          1.0
        </text>
        <g opacity={locked} fill="none" stroke={colors[2]} strokeWidth={5}>
          <path d="M983 407 V393 A17 17 0 0 1 1017 393 V407" />
          <rect x={975} y={407} width={50} height={37} rx={6} fill="white" />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 350, top: 580, fontSize: 36, opacity: locked }}>
        <span style={{ border: `3px solid ${pink}`, borderRadius: 12, padding: "10px 20px" }}>
          1.0 以外はエラー
        </span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 1150,
          top: 590,
          fontSize: 34,
          opacity: lower * (1 - reset),
        }}
      >
        いちばん確率の高い候補が
        <br />
        選ばれやすくなる
      </div>
      <div
        style={{
          position: "absolute",
          left: 350,
          top: 780,
          paddingLeft: 28,
          borderLeft: `6px solid ${colors[1]}`,
          fontSize: 44,
          opacity: progress(at(4)),
        }}
      >
        出力は変わるものとして、確かめ方を決める
      </div>
      <div style={{ position: "absolute", right: 130, top: 910, fontSize: 30, color: colors[2] }}>
        図は簡略化しています
      </div>
    </Stage>
  );
}
