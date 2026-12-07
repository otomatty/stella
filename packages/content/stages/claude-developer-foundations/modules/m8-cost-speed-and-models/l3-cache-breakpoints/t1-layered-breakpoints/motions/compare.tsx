// 文と動きの対応 (左にコード、右に積み重ね。コードは 6 行の枠の中で 1 行だけ書き換える)
// 0 「コードでは、指示と規則が system の 2 つのブロックです。」2・4 行目を明るくし、GUIDE に紫・POLICY に青の下線。積み重ねが出る。
// 1 「規則の末尾にだけ置くと、1 回目はここまで書き込まれます。」5 行目 (cache_control) を明るくする。規則の下に区切り、全体に黒の括弧「書き込み」。
// 2 「規則を更新した 2 回目は、指示の分も書き込み直しです。」規則に「更新」。括弧が出し直される。
// 3 「書き込みは、区切りを置いた位置にしかないからです。」指示の下に点線の札「書き込みなし」。
// 4 「そこで、指示の末尾にも区切りを置きます。」3 行目を cache_control に書き換える。指示の下に区切りが出る。
// 5 「1 回目は、指示と規則が別々に書き込まれます。」ツール〜指示と規則に、それぞれ黒の括弧「書き込み」。
// 6 「規則を更新した 2 回目は、指示までを読み込めます。」規則に「更新」。ツール〜指示の括弧が緑「読み込み」、規則は黒「書き込み」。
// 7 「書き込み直すのは、規則だけです。」規則の括弧をピンクの枠で囲む。
// 8 (term) 「このように、変わる頻度ごとに置く区切りを、階層型の区切りと呼びます。」部品の beats には入らない。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Chip, colors, Stage, progress, useBeats, useSeconds } from "./lib/kit";
import { Bracket, Flag, Stack, boundary } from "./lib/stack";

const X0 = 1230;
const LINES = [
  "system: [",
  '  { type: "text", text: GUIDE,',
  "    /* 区切りなし */ },",
  '  { type: "text", text: POLICY,',
  '    cache_control: { type: "ephemeral" } },',
  "],",
];

/** 括弧の出し直し。0 → 1 → 0 → 1 の 1 → 0 → 1 の部分。 */
const redraw = (t: number) => 1 - progress(t, 0, 0.2) * (1 - progress(t, 0.4, 0.3));

export default function Compare({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats);
  const stack = progress(at(0), 0.1, 0.5);
  const first = progress(at(1), 0, 0.4);
  const swapped = progress(at(4), 0, 0.3);
  const whole = first * redraw(at(2)) * (1 - swapped);
  const split = progress(at(5), 0.1, 0.4);
  const second = progress(at(6), 0, 0.4);
  const updated = Math.max(progress(at(2), 0, 0.4) * (1 - swapped), progress(at(6), 0, 0.4));
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={400}
        width={860}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1, 3] },
          { at: beats[1].start, lines: [4] },
          { at: beats[2].start, lines: [3, 4] },
          { at: beats[3].start, lines: [1, 2] },
          { at: beats[4].start, lines: [2] },
          { at: beats[5].start, lines: [2, 4] },
          { at: beats[7].start, lines: [4] },
        ]}
        underlines={[
          { line: 1, text: "GUIDE", color: colors.violet, from: beats[0].start },
          { line: 3, text: "POLICY", color: colors.blue, from: beats[0].start },
        ]}
        swaps={[{ line: 2, to: '    cache_control: { type: "ephemeral" } },', at: beats[4].start }]}
      />
      <Stack x0={X0} amounts={[stack, stack, stack, stack]} changed={updated} />
      <Flag x0={X0} at={2} amount={first} />
      <Flag x0={X0} at={1} amount={swapped} />
      <Chip
        x={X0 - 190}
        y={boundary(1)}
        text="書き込みなし"
        font={26}
        pad={18}
        h={44}
        dashed
        amount={progress(at(3), 0, 0.4)}
        opacity={1 - swapped}
      />
      <Bracket x0={X0} from={0} to={2} kind="write" amount={whole} />
      <Bracket x0={X0} from={0} to={1} kind="write" amount={split * (1 - second)} />
      <Bracket x0={X0} from={0} to={1} kind="read" amount={second} />
      <Bracket
        x0={X0}
        from={2}
        to={2}
        kind="write"
        amount={split * redraw(at(6))}
        focus={progress(at(7), 0, 0.4)}
      />
    </Stage>
  );
}
