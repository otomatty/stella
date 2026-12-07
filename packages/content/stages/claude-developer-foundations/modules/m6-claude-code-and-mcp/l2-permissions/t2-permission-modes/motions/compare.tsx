// 文と動きの対応 (左に defaultMode の 3 行、右に「読む」「編集する」の表)
// 0 「同じ操作でも、モードによって扱いが変わります。」3 行と表の見出しが出る。
// 1 「default では、読む操作は確認なしで通り、編集は確認が出ます。」1 行目と表の 1 行目をピンクの枠で囲む (青の確認なし・紫の確認する)。
// 2 「acceptEdits では、編集も確認なしで通ります。」2 行目と 2 行目の枠 (青・青)。
// 3 「plan では、編集は止まり、計画の承認を待ちます。」3 行目と 3 行目の枠 (青・赤の止まる)。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Focus, MONO, Tag } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const LINES = [
  '"defaultMode": "default",',
  '"defaultMode": "acceptEdits",',
  '"defaultMode": "plan"',
];
const ROWS = [
  { mode: "default", y: 420, read: "確認なし", edit: "確認する", editColor: colors.ask },
  { mode: "acceptEdits", y: 620, read: "確認なし", edit: "確認なし", editColor: colors.allow },
  { mode: "plan", y: 820, read: "確認なし", edit: "止まる", editColor: colors.deny },
];

export default function Compare({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [2.4, 3.6, 2.6, 3.2]);
  const head = progress(at(0), 0.2, 0.5);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        fontSize={38}
        x={40}
        y={420}
        width={976}
        time={time}
        lit={[
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [2] },
        ]}
      />
      <Appear x={1612} y={290} amount={head}>
        <text x={-142} y={0} textAnchor="middle" fontSize={30} fontWeight={600} fill={colors.ink}>
          読む
        </text>
        <text x={143} y={0} textAnchor="middle" fontSize={30} fontWeight={600} fill={colors.ink}>
          編集する
        </text>
      </Appear>
      {ROWS.map((row, i) => {
        const shown = progress(at(0), 0.4 + i * 0.15, 0.4);
        const focus = progress(at(i + 1), 0.1, 0.3) * (i < 2 ? 1 - progress(at(i + 2), 0, 0.3) : 1);
        return (
          <g key={row.mode}>
            <Appear x={1250} y={row.y} amount={shown}>
              <text
                x={-150}
                y={10}
                fontFamily={MONO}
                fontSize={28}
                fontWeight={600}
                fill={colors.ink}
              >
                {row.mode}
              </text>
            </Appear>
            <Tag
              text={row.read}
              fill={colors.allow}
              color="white"
              stroke={colors.allow}
              x={1590 - 120}
              y={row.y}
              font={26}
              pad={24}
              amount={shown}
            />
            <Tag
              text={row.edit}
              fill={row.editColor}
              color="white"
              stroke={row.editColor}
              x={1635 + 120}
              y={row.y}
              font={26}
              pad={24}
              amount={shown}
            />
            <Focus x={1090} y={row.y - 75} width={770} height={150} amount={focus} radius={20} />
          </g>
        );
      })}
    </Stage>
  );
}
