// 文と動きの対応 (左にコード、右に図。コードの枠は [24,330,976,191]、1 行 45px)
// motion の beats は、用語の幕 (term) の文を数えない。
// 0 「失敗した応答には、HTTP ステータスと、エラーの種類が入っています。」0 行目と 2 行目を明るくする。
// (用語の幕 「R42 の HTTP ステータスは、529 です。」)
// 1 「種類は overloaded_error で、API 全体の一時的な混雑です。」529 と overloaded_error に紫の下線。右上に 529 の札と、点が混み合う枠。
// (用語の幕 「R41 は、429 の rate_limit_error です。」)
// 2 「429 は、組織の回数や量の制限に届いたという意味です。」0 行目と 2 行目が 429 と rate_limit_error に書き換わり、青の下線。右下に 429 の札と、いっぱいになった目盛り。
// 3 「どちらも、時間を置けば通ることがあります。」2 枚のカードに時計が付き、下に札が出る。
//
// 文末の主な矩形 [x, y, 幅, 高さ]: カード [1090,195,700,270]・[1090,515,700,270]、時計 x=1720。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Box, colors, Label, Pill } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = ["HTTP 529", '{ "type": "error",', '  "error": { "type": "overloaded_error" } }'];

function Clock({ x, y, amount }: { x: number; y: number; amount: number }) {
  return (
    <Appear x={x} y={y} amount={amount}>
      <circle r={34} fill="white" stroke={colors.ink} strokeWidth={5} />
      <path
        d="M 0 -20 V 0 L 14 10"
        fill="none"
        stroke={colors.ink}
        strokeWidth={5}
        strokeLinecap="round"
      />
    </Appear>
  );
}

export default function Read({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.0, 3.4, 3.2, 2.4]);
  const clock = progress(at(3), 0, 0.5);
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={330}
        width={976}
        time={time}
        fontSize={34}
        lit={[{ at: beats[0].start, lines: [0, 2] }]}
        underlines={[
          { line: 0, text: "529", color: colors.violet, from: beats[1].start, to: beats[2].start },
          {
            line: 2,
            text: "overloaded_error",
            color: colors.violet,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 0, text: "429", color: colors.blue, from: beats[2].start },
          { line: 2, text: "rate_limit_error", color: colors.blue, from: beats[2].start },
        ]}
        swaps={[
          { line: 0, to: "HTTP 429", at: beats[2].start },
          { line: 2, to: '  "error": { "type": "rate_limit_error" } }', at: beats[2].start },
        ]}
      />
      <Box
        x={1440}
        y={330}
        width={700}
        height={270}
        amount={progress(at(1), 0.2, 0.5)}
        stroke={colors.violet}
      >
        <Pill x={-230} y={-70} text="529" font={36} fill={colors.violet} color="white" mono />
        <Label x={-230} y={10} text="API 全体が" size={30} />
        <Label x={-230} y={52} text="混み合っている" size={30} />
        {Array.from({ length: 15 }, (_, k) => (
          <circle
            // biome-ignore lint/suspicious/noArrayIndexKey: 並びが識別子
            key={k}
            cx={60 + (k % 5) * 54}
            cy={-70 + Math.floor(k / 5) * 62}
            r={20}
            fill={colors.violet}
            opacity={0.85}
          />
        ))}
      </Box>
      <Box
        x={1440}
        y={650}
        width={700}
        height={270}
        amount={progress(at(2), 0.3, 0.5)}
        stroke={colors.blue}
      >
        <Pill x={-230} y={-70} text="429" font={36} fill={colors.blue} color="white" mono />
        <Label x={-230} y={10} text="組織の制限に" size={30} />
        <Label x={-230} y={52} text="届いた" size={30} />
        <rect x={20} y={-40} width={300} height={70} rx={14} fill={colors.gray} />
        <rect
          x={20}
          y={-40}
          width={300 * progress(at(2), 0.6, 0.8)}
          height={70}
          rx={14}
          fill={colors.blue}
        />
      </Box>
      <Clock x={1720} y={230} amount={clock} />
      <Clock x={1720} y={550} amount={clock} />
      <Pill x={1440} y={880} text="時間を置くと通ることがある" font={32} amount={clock} />
    </Stage>
  );
}
