// 文と動きの対応 (左に 2 つの設定ファイル、右に強さの順)
// 0 「プロジェクトの設定では、モデルが一つに決まっています。」1・2 行目を明るくする。
// 1 「自分のローカルの設定に、別のモデルを書きます。」3・4 行目を明るくする。
// 2 「同じ項目は、上にある設定が強く効きます。」右に強さの順 (ローカル・プロジェクト・ユーザー)。ローカルの札をピンクの枠で囲む。
// 3 「変わるのは自分の作業だけで、同僚の作業は変わりません。」下に「自分」「同僚」の札。
// 4 「許可の一覧のような配列は、上書きではなく、足し合わされます。」下に「許可の一覧は足し合わされる」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Chip, Label } from "./lib/parts";
import { Board, colors, useSeconds, widthOf } from "./lib/shared";

const LINES = [
  "// .claude/settings.json",
  '{ "model": "claude-sonnet-5" }',
  "// .claude/settings.local.json",
  '{ "model": "claude-opus-5-5" }',
];
const STACK = [
  { t: "ローカル", c: colors.muted },
  { t: "プロジェクト", c: colors.blue },
  { t: "ユーザー", c: colors.muted },
] as const;
const CX = 1500;
const cy = (i: number) => 400 + i * 95;

export default function Precedence({ beats }: MotionProps) {
  const time = useSeconds();
  return (
    <Board
      beats={beats}
      items={[
        {
          show: -1,
          children: (
            <CodePane
              lines={LINES}
              x={40}
              y={340}
              width={1000}
              time={time}
              lit={[
                { at: beats[0].start, lines: [0, 1] },
                { at: beats[1].start, lines: [2, 3] },
                { at: beats[2].start, lines: [] },
              ]}
            />
          ),
        },
        {
          show: 2,
          children: (
            <g>
              <Label x={CX} y={320} text="強い" anchor="middle" color={colors.muted} font={28} />
              <Arrow from={[1790, 650]} to={[1790, 360]} />
            </g>
          ),
        },
        ...STACK.map((s, i) => ({
          show: 2,
          delay: i * 0.15,
          ring:
            i === 0
              ? {
                  box: [
                    CX - (widthOf(s.t, 28) + 40) / 2,
                    cy(0) - 26,
                    widthOf(s.t, 28) + 40,
                    52,
                  ] as const,
                  from: 2,
                  to: 3,
                  r: 26,
                }
              : undefined,
          children: <Chip x={CX} y={cy(i)} text={s.t} fill={s.c} font={28} />,
        })),
        {
          show: 3,
          children: (
            <g>
              <Chip
                x={400}
                y={700}
                text="自分: claude-opus-5-5"
                fill={colors.muted}
                mono
                font={26}
              />
              <Chip
                x={400}
                y={780}
                text="同僚: claude-sonnet-5"
                fill={colors.blue}
                mono
                font={26}
              />
            </g>
          ),
        },
        {
          show: 4,
          children: (
            <Chip
              x={1300}
              y={800}
              text="許可の一覧は、足し合わされる"
              fill="white"
              color={colors.ink}
              stroke={colors.gray}
              font={28}
            />
          ),
        },
      ]}
    />
  );
}
