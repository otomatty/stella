// 文と動きの対応 (左に usage のコード、右にトークン数の棒。まず数の順位を見て、費用の順位を予想する)
// 0 「usage には、4 種類のトークン数が入っています。」4 行を明るくし、色の下線。右に 4 本の棒が出る。
// 1 「多い順に、通常入力、読み込み、書き込み、出力です。」棒の左に 1〜4 の丸い札が順に出る。
// 2 「では、費用もこの順になるでしょうか。」右に大きなピンクの「?」。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CODE_LINES, colors, ITEMS, QuestionMark, Rank } from "./lib/parts";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";

const TOKEN_RANK = { input: 1, read: 2, write: 3, output: 4 } as const;
const X0 = 1190;
const top = (i: number) => 270 + i * 150;
const FIELD = {
  input: '"input_tokens"',
  write: '"cache_creation_input_tokens"',
  read: '"cache_read_input_tokens"',
  output: '"output_tokens"',
} as const;

export default function ByTokens({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  return (
    <Stage>
      <CodePane
        lines={CODE_LINES}
        x={40}
        y={330}
        width={976}
        time={time}
        lit={[{ at: beats[0].start, lines: [2, 3, 4, 5] }]}
        underlines={ITEMS.map((item, i) => ({
          line: i + 2,
          text: FIELD[item.id],
          color: item.color,
          from: beats[0].start,
        }))}
      />
      <Appear x={X0} y={200} amount={progress(at(0), 0, 0.4)}>
        <text fontSize={30} fontWeight={700} fill={colors.ink}>
          トークン数 (1,000 件の合計)
        </text>
      </Appear>
      {ITEMS.map((item, i) => {
        const width = item.man * 0.65;
        return (
          <g key={item.id}>
            <Appear x={X0} y={top(i)} amount={progress(at(0), 0.1 + i * 0.15, 0.4)}>
              <text y={28} fontSize={28} fontWeight={600} fill={item.color}>
                {item.label}
              </text>
              <rect y={46} width={width} height={44} rx={8} fill={item.color} />
              <text x={width + 18} y={80} fontSize={32} fontWeight={700} fill={colors.ink}>
                {item.tokens}
              </text>
            </Appear>
            <Rank
              x={X0 - 56}
              y={top(i) + 68}
              n={TOKEN_RANK[item.id]}
              amount={progress(at(1), (TOKEN_RANK[item.id] - 1) * 0.35, 0.4)}
            />
          </g>
        );
      })}
      <QuestionMark x={1700} y={630} amount={progress(at(2), 0, 0.4)} />
    </Stage>
  );
}
