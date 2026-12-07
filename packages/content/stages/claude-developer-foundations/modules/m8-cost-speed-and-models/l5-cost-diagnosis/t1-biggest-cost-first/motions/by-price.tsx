// 文と動きの対応 (左に同じ usage のコード、右に「トークン数 × 倍率 = 費用」。最後に費用の順へ並べ替える)
// 0 「費用は、トークン数に単価を掛けて出します。」4 行を明るくし、見出しが「トークン数 × 倍率 = 費用」に替わる。
// 1 「この例では、通常入力を 100 万トークンあたり 1 ドルとします。」通常入力の行に「× 1 倍」と 8 ドルの棒。
// 2 「書き込みは 1.25 倍なので、1 ドルです。」書き込みの行に倍率と棒。
// 3 「読み込みは、この例では 0.1 倍なので 0.10 ドルです。」読み込みの行に倍率と棒。
// 4 「出力は 5 倍なので、40 万トークンで 2 ドルです。」出力の行に倍率と棒。
// 5 「費用の順に並べ直すと、出力が 2 番目になります。」行が費用の大きい順に入れ替わり、順位の札が付く。
// 6 「トークン数で 2 番目だった読み込みは、費用では最後です。」読み込みの行をピンクの枠で囲み、札を添える。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CODE_LINES, colors, Focus, ITEMS, type ItemId, Rank, Tag, textWidth } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";

const X0 = 1190;
const top = (index: number) => 270 + index * 150;
const COST_ORDER: Record<ItemId, number> = { input: 0, output: 1, write: 2, read: 3 };
const REVEAL: Record<ItemId, number> = { input: 1, write: 2, read: 3, output: 4 };
const FIELD = {
  input: '"input_tokens"',
  write: '"cache_creation_input_tokens"',
  read: '"cache_read_input_tokens"',
  output: '"output_tokens"',
} as const;

export default function ByPrice({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const move = progress(at(5), 0, 0.9);
  const readY = top(3);
  return (
    <Stage>
      <CodePane
        lines={CODE_LINES}
        x={40}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [2, 3, 4, 5] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [3] },
          { at: beats[3].start, lines: [4] },
          { at: beats[4].start, lines: [5] },
          { at: beats[5].start, lines: [2, 3, 4, 5] },
          { at: beats[6].start, lines: [4] },
        ]}
        underlines={ITEMS.map((item, i) => ({
          line: i + 2,
          text: FIELD[item.id],
          color: item.color,
          from: beats[0].start,
        }))}
      />
      <g opacity={1 - progress(at(0), 0, 0.3)}>
        <text x={X0} y={200} fontSize={30} fontWeight={700} fill={colors.ink}>
          トークン数 (1,000 件の合計)
        </text>
      </g>
      <Appear x={X0} y={200} amount={progress(at(0), 0.1, 0.4)}>
        <text fontSize={30} fontWeight={700} fill={colors.ink}>
          トークン数 × 倍率 = 費用
        </text>
      </Appear>
      {ITEMS.map((item, i) => {
        const shown = progress(at(REVEAL[item.id]), 0, 0.5);
        const row = i + (COST_ORDER[item.id] - i) * move;
        const y = top(row);
        const barWidth = Math.max(6, item.cost * 40);
        const times = `× ${item.times} 倍`;
        return (
          <g key={item.id}>
            <text x={X0} y={y + 28} fontSize={28} fontWeight={600} fill={item.color}>
              {item.label}
            </text>
            <text x={X0 + 320} y={y + 28} fontSize={28} fill={colors.ink}>
              {item.tokens}
            </text>
            <Appear x={X0 + 320 + textWidth(item.tokens, 28) + 14} y={y + 28} amount={shown}>
              <text fontSize={28} fill={colors.ink}>
                {times}
              </text>
            </Appear>
            <Appear x={X0} y={y} amount={shown}>
              <rect y={46} width={barWidth} height={44} rx={8} fill={item.color} />
              <text x={barWidth + 18} y={80} fontSize={32} fontWeight={700} fill={colors.ink}>
                {item.costText}
              </text>
            </Appear>
            <Rank
              x={X0 - 56}
              y={y + 68}
              n={COST_ORDER[item.id] + 1}
              amount={progress(at(5), 0.5, 0.4)}
            />
          </g>
        );
      })}
      <Focus x={X0 - 88} y={readY - 10} width={700} height={108} amount={progress(at(6), 0, 0.4)} />
      <Tag
        x={X0 + 250}
        y={readY + 42}
        text="トークン数は 2 番目"
        amount={progress(at(6), 0.2, 0.4)}
      />
    </Stage>
  );
}
