// 文と動きの対応 (左に SKILL.md、右にフォルダーの図)
// 0 「コードでは、貼っていた手順は、SKILL.md の本文です。」本文の 3 行 (5〜7 行目) を明るくする。右に SKILL.md の札 (紫)。
// (用語「Skill」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 1 「SKILL.md は、.claude/skills の下のフォルダーに置きます。」右にフォルダーの入れ子 (.claude → skills → stock-report) が伸びる。
// 2 「name の stock-report が、呼び出すときの名前になります。」2 行目を明るくし stock-report に紫の下線。「/stock-report」の札。
// 3 「description には、使う場面を書きます。」3 行目を明るくし description に紫の下線。「使う場面」の札。
// 4 「これで、貼らなくても、手順を呼び出せます。」本文の 3 行を明るくする。
//
// 主な矩形 [x, y, 幅, 高さ]: コード [24,300,976,330]、フォルダーの図 [1100,300,760,420]。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Pill, textWidth } from "./lib/parts";
import { SKILL_LINES } from "./lib/skill-lines";
import { progress, Stage, useBeats, useTime } from "./lib/shared";

export default function MoveToSkill({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 4.6, 3.6, 2.6, 3.0]);
  const time = useTime();
  const rows = [
    { text: ".claude", depth: 0, y: 380 },
    { text: "skills", depth: 1, y: 480 },
    { text: "stock-report", depth: 2, y: 580 },
  ];
  const left = (depth: number) => 1120 + depth * 80;
  const pillX = (text: string, depth: number) => left(depth) + (textWidth(text, 38) + 40) / 2;
  return (
    <Stage>
      <CodePane
        lines={SKILL_LINES}
        x={24}
        y={300}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [4, 5, 6] },
          { at: beats[1].start, lines: [0, 1, 2, 3] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [2] },
          { at: beats[4].start, lines: [4, 5, 6] },
        ]}
        underlines={[
          { line: 1, text: "stock-report", color: colors.violet, from: beats[2].start },
          { line: 2, text: "description", color: colors.violet, from: beats[3].start },
        ]}
      />
      {rows.map((r, i) => (
        <Pill
          key={r.text}
          x={pillX(r.text, r.depth)}
          y={r.y}
          text={r.text}
          mono
          font={38}
          amount={progress(at(1), 0.2 + i * 0.9, 0.4)}
        />
      ))}
      {[0, 1, 2].map((i) => (
        <g
          key={`l${i}`}
          opacity={progress(at(1), 0.5 + i * 0.9, 0.3)}
          stroke={colors.ink}
          strokeWidth={4}
          fill="none"
          strokeLinecap="round"
        >
          <path
            d={`M ${left(i) + 30} ${rows[i].y + 36} V ${rows[i].y + 100} H ${left(i + 1) - 6}`}
          />
        </g>
      ))}
      <Pill
        x={pillX("SKILL.md", 3)}
        y={680}
        text="SKILL.md"
        mono
        font={38}
        fill={colors.violet}
        color="white"
        amount={progress(at(0), 0.3, 0.4)}
      />
      <Pill
        x={1760}
        y={580}
        text="/stock-report"
        mono
        font={28}
        stroke={colors.violet}
        fill="white"
        amount={progress(at(2), 0.5, 0.4)}
      />
      <Pill
        x={1400}
        y={800}
        text="使う場面"
        font={34}
        stroke={colors.violet}
        fill="white"
        amount={progress(at(3), 0.4, 0.4)}
      />
      <Pill
        x={1400}
        y={890}
        text="手順の本文"
        font={34}
        stroke={colors.violet}
        fill="white"
        amount={progress(at(4), 0.3, 0.4)}
      />
    </Stage>
  );
}
