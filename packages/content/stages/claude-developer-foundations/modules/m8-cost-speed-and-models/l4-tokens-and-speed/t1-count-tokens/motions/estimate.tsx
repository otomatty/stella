// 文と動きの対応 (左に同じコード、右に図)
// 0 「返ってくる数は、見積もりです。」6 行目を明るくし、図の上に「数えた値」の札。
// 1 「実際の入力のトークン数と、少しずれることがあります。」「実際の入力」の札と「≈」「少しずれる」が出る。
// 2 「また、モデルによって、同じ文章でも数が変わります。」2 行目 (model) を明るくする。下に 2 本の棒 (前のモデル・使うモデル) が出る。
// 3 「新しいモデルでは、前のモデルより、およそ 3 割多くなります。」使うモデルの棒が長く伸び、札「およそ 3 割多い」が出る。
// 4 「前のモデルで数えた値は、そのまま使えません。」前のモデルの棒に赤い ✕。
// 5 「使うモデルの ID で、数え直します。」2 行目の model の値に青の下線。使うモデルの棒をピンクの枠で囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import { RED } from "../../../../../../../remotion/lib/kit";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Chip, colors, Focus, progress, Stage, useBeats, useSeconds } from "./lib/kit";

const LINES = [
  "response = client.messages.count_tokens(",
  '    model="claude-opus-5-5",',
  "    system=return_policy,",
  "    messages=messages,",
  ")",
  "print(response.json())",
];
const BAR_X = 1100;
const OLD_W = 380;
const NEW_W = 494;

export default function Estimate({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const grow = progress(at(3), 0, 0.7);
  const bars = progress(at(2), 0.3, 0.4);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={300}
        width={976}
        fontSize={36}
        time={time}
        lit={[
          { at: beats[0].start, lines: [5] },
          { at: beats[2].start, lines: [1] },
          { at: beats[5].start, lines: [1] },
        ]}
        underlines={[
          { line: 1, text: '"claude-opus-5-5"', color: colors.count, from: beats[5].start },
        ]}
      />
      <Chip
        x={1250}
        y={230}
        lines={["数えた値"]}
        fill="white"
        color={colors.count}
        stroke={colors.count}
        w={340}
        amount={progress(at(0), 0.1, 0.4)}
      />
      <Appear x={1460} y={230} amount={progress(at(1), 0, 0.4)}>
        <text textAnchor="middle" y={18} fontSize={56} fontWeight={700} fill={colors.ink}>
          ≈
        </text>
      </Appear>
      <Chip
        x={1670}
        y={230}
        lines={["実際の入力"]}
        fill={colors.gray}
        color={colors.ink}
        w={340}
        amount={progress(at(1), 0.1, 0.4)}
      />
      <Chip
        x={1460}
        y={330}
        lines={["少しずれる"]}
        fill="white"
        color={colors.ink}
        stroke={colors.gray}
        font={24}
        amount={progress(at(1), 0.4, 0.4)}
      />
      <g opacity={bars}>
        <text x={BAR_X} y={500} fontSize={28} fill={colors.ink}>
          前のモデルで数えた値
        </text>
        <rect x={BAR_X} y={520} width={OLD_W} height={64} rx={12} fill={colors.gray} />
        <text x={BAR_X} y={650} fontSize={28} fill={colors.ink}>
          使うモデルで数えた値
        </text>
      </g>
      <g opacity={bars}>
        <rect
          x={BAR_X}
          y={670}
          width={OLD_W + (NEW_W - OLD_W) * grow}
          height={64}
          rx={12}
          fill={colors.count}
        />
      </g>
      <Focus x={BAR_X} y={670} width={NEW_W} height={64} amount={progress(at(5), 0.3, 0.3)} />
      <Chip
        x={1735}
        y={702}
        lines={["およそ 3 割多い"]}
        fill="white"
        color={colors.ink}
        stroke={colors.gray}
        font={26}
        amount={progress(at(3), 0.5, 0.4)}
      />
      <Appear x={BAR_X + OLD_W + 50} y={552} amount={progress(at(4), 0, 0.4)}>
        <path
          d="M -18 -18 L 18 18 M 18 -18 L -18 18"
          fill="none"
          stroke={RED}
          strokeWidth={6}
          strokeLinecap="round"
        />
      </Appear>
    </Stage>
  );
}
