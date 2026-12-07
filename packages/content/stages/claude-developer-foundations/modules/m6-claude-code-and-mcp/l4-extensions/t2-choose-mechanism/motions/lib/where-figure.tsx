import { CodePane } from "../../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../../remotion/motions";
import { colors, Pill } from "./parts";
import { progress, Stage, useBeats, useTime } from "./shared";

const LINES = [
  "# CLAUDE.md",
  "日付の書式は YYYY-MM-DD にそろえる。",
  "# .claude/skills/stock-report/SKILL.md",
  "description: 週次の在庫レポートを作るときに使う",
  "# .claude/settings.json",
  '"PreToolUse": [{ "matcher": "Edit|Write" }]',
];
const AXIS_X = 1190;
const STOPS = [
  { y: 400, label: "セッションの開始" },
  { y: 610, label: "頼んだとき" },
  { y: 820, label: "ツールの実行前" },
];

export function WhereFigure({ beats, hook }: MotionProps & { hook: boolean }) {
  const at = useBeats(beats, hook ? [3.0, 3.8] : [3.2, 3.0, 3.6, 3.2]);
  const time = useTime();
  const appear = hook
    ? [1, 1, progress(at(0), 0.2, 0.4)]
    : [progress(at(0), 0.2, 0.4), progress(at(2), 0.2, 0.4), 0];
  const old = hook ? 0.45 : 1;
  return (
    <Stage>
      <CodePane
        lines={hook ? LINES : LINES.slice(0, 4)}
        x={24}
        y={300}
        width={976}
        time={time}
        lit={
          hook
            ? [
                { at: beats[0].start, lines: [4, 5] },
                { at: beats[1].start, lines: [5] },
              ]
            : [
                { at: beats[0].start, lines: [0, 1] },
                { at: beats[1].start, lines: [1] },
                { at: beats[2].start, lines: [2, 3] },
                { at: beats[3].start, lines: [3] },
              ]
        }
        underlines={
          hook ? [{ line: 5, text: "PreToolUse", color: colors.amber, from: beats[0].start }] : []
        }
      />
      <path
        d={`M ${AXIS_X} 340 V 900`}
        stroke={colors.gray}
        strokeWidth={8}
        strokeLinecap="round"
        fill="none"
      />
      {STOPS.map((s, i) => (
        <g key={s.label} opacity={appear[i] * (hook && i < 2 ? old : 1)}>
          <circle cx={AXIS_X} cy={s.y} r={16} fill="white" stroke={colors.ink} strokeWidth={6} />
          <text x={AXIS_X + 40} y={s.y + 13} fontSize={36} fontWeight={600} fill={colors.ink}>
            {s.label}
          </text>
        </g>
      ))}
      <Pill
        x={1700}
        y={400}
        text="CLAUDE.md"
        font={32}
        mono
        fill={colors.blue}
        color="white"
        amount={appear[0] * (hook ? old : 1)}
      />
      <Pill
        x={1700}
        y={610}
        text="Skill"
        font={32}
        mono
        fill={colors.violet}
        color="white"
        amount={appear[1] * (hook ? old : 1)}
      />
      <Pill
        x={1700}
        y={820}
        text="PreToolUse"
        font={32}
        mono
        fill={colors.amber}
        color="white"
        amount={appear[2]}
      />
      <Pill
        x={1700}
        y={485}
        text="日付の書式"
        font={30}
        stroke={colors.blue}
        fill="white"
        amount={hook ? old : progress(at(1), 0.3, 0.4)}
      />
      <Pill
        x={1700}
        y={695}
        text="報告の手順"
        font={30}
        stroke={colors.violet}
        fill="white"
        amount={hook ? old : progress(at(3), 0.3, 0.4)}
      />
      <Pill
        x={1700}
        y={905}
        text="原本の保護"
        font={30}
        stroke={colors.amber}
        fill="white"
        amount={hook ? progress(at(1), 0.3, 0.4) : 0}
      />
    </Stage>
  );
}
