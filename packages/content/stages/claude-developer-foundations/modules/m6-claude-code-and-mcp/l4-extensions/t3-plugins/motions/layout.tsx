// 文と動きの対応 (左にプラグインのフォルダー、右にプラグインの図)
// 0 「コードでは、Skill とフックを、一つのディレクトリにまとめます。」1 行目を明るくする。右に青い枠 (プラグイン) と、中に紫の紙 (Skill)・琥珀の札 (フック)。
// (用語「プラグイン」「マニフェスト」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 1 「.claude-plugin には、plugin.json だけを置きます。」2〜3 行目を明るくし plugin.json に青の下線。枠の上に「.claude-plugin」の札、のち「plugin.json」の札になる。
// 2 「skills と hooks は、プラグインの直下に置きます。」4〜7 行目を明るくし skills に紫・hooks に琥珀の下線。紙と札をピンクの枠で囲む。
// 3 「一つのディレクトリなので、一式をそのまま渡せます。」1 行目を明るくする。枠の下に 2 つのリポジトリへの矢印。
//
// 主な矩形 [x, y, 幅, 高さ]: コード [24,300,976,330]、プラグインの枠 [1100,320,760,400]。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors, Pill, Sheet } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useTime } from "./lib/shared";

const LINES = [
  "stock-report-kit/",
  "  .claude-plugin/",
  "    plugin.json",
  "  skills/",
  "    stock-report/SKILL.md",
  "  hooks/",
  "    hooks.json",
];

export default function Layout({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 3.6, 3.8, 3.8]);
  const time = useTime();
  const box = progress(at(0), 0.3, 0.5);
  const bundle = progress(at(2), 0.2, 0.3);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={24}
        y={300}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1, 2] },
          { at: beats[2].start, lines: [3, 4, 5, 6] },
          { at: beats[3].start, lines: [0] },
        ]}
        underlines={[
          { line: 2, text: "plugin.json", color: colors.blue, from: beats[1].start },
          { line: 3, text: "skills", color: colors.violet, from: beats[2].start },
          { line: 5, text: "hooks", color: colors.amber, from: beats[2].start },
        ]}
      />
      <Appear x={1480} y={520} amount={box}>
        <rect
          x={-380}
          y={-200}
          width={760}
          height={400}
          rx={28}
          fill="white"
          stroke={colors.blue}
          strokeWidth={8}
        />
        <text
          x={-340}
          y={-150}
          fontSize={36}
          fontWeight={700}
          fontFamily={'"JetBrains Mono", "Noto Sans JP", monospace'}
          fill={colors.blue}
        >
          stock-report-kit
        </text>
      </Appear>
      <Pill
        x={1270}
        y={430}
        text=".claude-plugin"
        mono
        font={32}
        fill="white"
        stroke={colors.blue}
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Pill
        x={1650}
        y={430}
        text="plugin.json"
        mono
        font={32}
        fill={colors.blue}
        color="white"
        amount={progress(at(1), 1.6, 0.4)}
      />
      <Arrow
        from={{ x: 1445, y: 430 }}
        to={{ x: 1515, y: 430 }}
        draw={progress(at(1), 1.2, 0.4)}
        color={colors.blue}
      />
      <Sheet
        x={1300}
        y={580}
        w={150}
        h={180}
        color={colors.violet}
        rows={3}
        amount={box}
        frame={bundle}
      />
      <Pill
        x={1650}
        y={580}
        text="フック"
        font={34}
        fill={colors.amber}
        color="white"
        amount={progress(at(0), 1.2, 0.4)}
        frame={bundle}
      />
      <Pill x={1300} y={850} text="注文サポート" font={32} amount={progress(at(3), 0.6, 0.4)} />
      <Pill x={1660} y={850} text="配送管理" font={32} amount={progress(at(3), 0.9, 0.4)} />
      <Arrow
        from={{ x: 1400, y: 735 }}
        to={{ x: 1320, y: 805 }}
        draw={progress(at(3), 0.3, 0.4)}
        color={colors.blue}
      />
      <Arrow
        from={{ x: 1560, y: 735 }}
        to={{ x: 1640, y: 805 }}
        draw={progress(at(3), 0.5, 0.4)}
        color={colors.blue}
      />
    </Stage>
  );
}
