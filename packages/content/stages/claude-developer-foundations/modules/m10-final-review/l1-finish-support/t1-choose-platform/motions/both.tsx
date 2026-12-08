// 文と動きの対応 (表)
// 0 「Google Cloud のページにも、同じ一覧があります。」Amazon Bedrock と Google Cloud の見出しが出る。
// 1 「Batches API と Files API は、どちらも使えません。」2 行の表に赤の ✕ と「非対応」。
// 2 「移す前に、機能のページと基盤のページを、両方開きます。」下にピンクの枠の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, colors, Cross, Pill, progress, Stage, useBeats } from "./lib/kit";

const ROWS = [
  { text: "Message Batches API", color: colors.amber, y: 520 },
  { text: "Files API", color: colors.blue, y: 720 },
];
export default function Both({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 4.6, 4.0]);
  return (
    <Stage>
      <Pill
        x={1000}
        y={330}
        text="Amazon Bedrock"
        color={colors.violet}
        solid
        font={34}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Pill
        x={1500}
        y={330}
        text="Google Cloud"
        color={colors.green}
        solid
        font={34}
        amount={progress(at(0), 0.8, 0.4)}
      />
      {ROWS.map((r, i) => (
        <g key={r.text}>
          <Pill
            x={370}
            y={r.y}
            text={r.text}
            color={r.color}
            solid
            font={32}
            amount={progress(at(1), i * 0.8, 0.4)}
          />
          {[1000, 1500].map((x, k) => (
            <g key={x}>
              <Cross
                x={x - 90}
                y={r.y}
                amount={progress(at(1), 0.3 + i * 0.8 + k * 0.3, 0.4)}
                size={26}
              />
              <Appear x={x + 40} y={r.y} amount={progress(at(1), 0.3 + i * 0.8 + k * 0.3, 0.4)}>
                <text textAnchor="middle" fontSize={34} fontWeight={600} fill={colors.ink} y={12}>
                  非対応
                </text>
              </Appear>
            </g>
          ))}
        </g>
      ))}
      <Pill
        x={960}
        y={890}
        text="機能のページと、基盤のページ"
        color={colors.accent}
        font={34}
        amount={progress(at(2), 0.3, 0.5)}
      />
    </Stage>
  );
}
