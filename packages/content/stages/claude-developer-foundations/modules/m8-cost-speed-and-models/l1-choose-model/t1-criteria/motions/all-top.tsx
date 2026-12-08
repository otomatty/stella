// 文と動きの対応 (左にコード、右に図)
// 0 「まず、すべての処理に、Claude Opus 5.5 を使ってみます。」3 枚の処理の札に紫の model の札が付く。
// 1 「model に、claude-opus-5-5 を指定します。」2 行目を明るくし、値に紫の下線。
// 2 「月末の請求が、予算を超えてしまいました。」請求の札に橙の「予算を超えた」と赤の✕。
// 3 「分類は単純な処理なので、速さと安さが大事でした。」分類の札をピンクの枠で囲む。
// 4 「選ぶ前に確かめる基準が、足りないままでした。」下に「基準が未決定」の札。
//
// 主な矩形 [x, y, 幅, 高さ]: コード [40,330,976,281]、処理の札 [1160,245,620,90] ほか 2 枚、請求の札 [1160,640,620,110]。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Card,
  colors,
  MONO,
  Mark,
  Pill,
  progress,
  Stage,
  useBeats,
  useSeconds,
} from "./lib/kit";

const LINES = [
  "const reply = await client.messages.create({",
  '  model: "claude-opus-5-5",',
  "  max_tokens: 1024,",
  "  messages,",
  "});",
];
const JOBS = ["問い合わせの分類", "返信の下書き", "難しい相談の判断"];

export default function AllTop({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3, 2.4, 2.4, 3, 2.6]);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={330}
        width={976}
        time={time}
        lit={[{ at: beats[1].start, lines: [1] }]}
        underlines={[
          { line: 1, text: '"claude-opus-5-5"', color: colors.power, from: beats[1].start },
        ]}
      />
      {JOBS.map((job, i) => (
        <Appear key={job} x={1470} y={290 + i * 120} amount={progress(at(0), i * 0.35, 0.45)}>
          <rect x={-310} y={-45} width={620} height={90} rx={18} fill={colors.pale} />
          <text x={-280} y={12} fontSize={32} fontWeight={600} fill={colors.ink}>
            {job}
          </text>
          <rect x={30} y={-28} width={260} height={56} rx={12} fill={colors.power} />
          <text
            x={160}
            y={9}
            textAnchor="middle"
            fontSize={26}
            fontWeight={600}
            fontFamily={MONO}
            fill="white"
          >
            claude-opus-5-5
          </text>
          {i === 0 ? (
            <rect
              x={-318}
              y={-53}
              width={636}
              height={106}
              rx={24}
              fill="none"
              stroke={colors.accent}
              strokeWidth={5}
              opacity={progress(at(3), 0.2, 0.3) * (1 - progress(at(4), 0, 0.3))}
            />
          ) : null}
        </Appear>
      ))}
      <Card
        x={1470}
        y={690}
        w={620}
        h={110}
        lines={["月末の請求"]}
        font={34}
        align="start"
        fill={colors.pale}
        amount={progress(at(2), 0, 0.45)}
      />
      <Pill
        x={1620}
        y={690}
        text="予算を超えた"
        font={28}
        fill={colors.cost}
        color="white"
        amount={progress(at(2), 0.4, 0.4)}
      />
      <Mark x={1100} y={690} kind="bad" amount={progress(at(2), 0.7, 0.3)} />
      <Pill
        x={1470}
        y={850}
        text="基準が未決定"
        font={34}
        fill="white"
        frame={1}
        amount={progress(at(4), 0, 0.45)}
      />
    </Stage>
  );
}
