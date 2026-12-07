// 文と動きの対応 (左にコード、右に subtype ごとの行き先と記録の札)
// (用語「subtype」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 0 「success のときだけ、result を表示します。」4〜5 行目を明るくする。success の行 (札 → 集計結果を表示) が出る。
// 1 「error_max_turns は、回数の上限で止まった印です。」6〜7 行目を明るくする。error_max_turns の行 (→ 回数の上限で中断)。
// 2 「error_max_budget_usd は、費用の上限で止まった印です。」6〜7 行目を明るくする。error_max_budget_usd の行 (→ 費用の上限で中断)。
// 3 「どの結果にも、session_id と total_cost_usd が付きます。」3 行目を明るくする。下に session_id と total_cost_usd の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Appear } from "./lib/shared";
import { Arrow, Frame, Pill, Sheet, colors } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";

const code = [
  "for await (const message of stream) {",
  '  if (message.type === "result") {',
  "    log(message.session_id, message.total_cost_usd);",
  '    if (message.subtype === "success") {',
  "      showReport(message.result);",
  "    } else {",
  "      showStopped(message.subtype);",
  "    }",
  "  }",
  "}",
];

const rows = [
  { subtype: "success", out: "集計結果を表示", color: colors.ink },
  { subtype: "error_max_turns", out: "回数の上限で中断", color: colors.turns },
  { subtype: "error_max_budget_usd", out: "費用の上限で中断", color: colors.budget },
];

export default function CheckSubtype({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.8, 4.2, 4.6]);
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={240}
        width={976}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3, 4] },
          { at: beats[1].start, lines: [5, 6] },
          { at: beats[2].start, lines: [5, 6] },
          { at: beats[3].start, lines: [2] },
        ]}
        underlines={[{ line: 3, text: "subtype", color: colors.accent, from: 0 }]}
      />
      {rows.map((r, i) => {
        const a = progress(at(i), 0, 0.4);
        const y = 300 + i * 140;
        return (
          <g key={r.subtype}>
            <Pill x={1290} y={y} text={r.subtype} color={r.color} font={28} mono amount={a} />
            <Arrow
              from={{ x: 1490, y }}
              to={{ x: 1580, y }}
              color={r.color}
              draw={progress(at(i), 0.3, 0.4)}
            />
            <Appear x={1600} y={y} amount={progress(at(i), 0.5, 0.4)}>
              <rect x={0} y={-36} width={290} height={72} rx={14} fill={colors.gray} />
              <text
                x={145}
                y={10}
                textAnchor="middle"
                fontSize={26}
                fontWeight={600}
                fill={colors.ink}
              >
                {r.out}
              </text>
            </Appear>
          </g>
        );
      })}
      <Sheet
        x={1090}
        y={760}
        width={740}
        rows={[{ text: "session_id" }, { text: "total_cost_usd" }]}
        font={30}
        amount={progress(at(3), 0, 0.4)}
      />
      <Frame x={1080} y={750} width={760} height={140} amount={progress(at(3), 0.4, 0.3)} rx={22} />
    </Stage>
  );
}
