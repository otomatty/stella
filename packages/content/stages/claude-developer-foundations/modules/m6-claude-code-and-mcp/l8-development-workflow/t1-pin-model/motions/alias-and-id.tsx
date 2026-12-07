// 文と動きの対応 (左にコード、右に図。コードは 4 行の枠の中で書き換える)
// 0 「先週の起動には、--model opus と書いています。」2 行目を明るくし opus に紫の下線。先週の行 (ロボット・紫の札) が出る。
// 1 「今週の起動にも、同じ opus と書いています。」4 行目を明るくし opus に紫の下線。今週の行が出る。
// 2 「別名が指すバージョンは、時間とともに変わります。」(term の文の次) 今週の紫の札をピンクの枠で囲む。
// 3 「今週の opus は、先週と別のモデルを指すことがあります。」今週のロボットの色が変わり、間に「≠」。
// 4 「これでは、プロンプトだけの違いを比べられません。」「≠」をピンクの枠で囲む。
// 5 「先週の起動を、完全なモデル ID に書き換えます。」2 行目を ID に書き換え。先週の札が青の ID に替わる。
// 6 「今週の起動も、同じ ID に書き換えます。」4 行目を書き換え。今週の札が青の ID に替わる。
// 7 「この ID が指すモデルは、変わりません。」今週のロボットの色が元に戻る。青の札を囲む。
// 8 「これで、先週と今週のモデルをそろえて比べられます。」「≠」が「＝」に替わり、囲む。
// (動画の文の番号は、term の文のぶん 2 以降が 1 つずつ後ろにずれる。この番号は部品の beats の番号)
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors, Ring, Robot, Tag } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useTime } from "./lib/shared";

const LINES = [
  "// 先週の評価",
  'claude -p "返品を案内して" --model opus',
  "// 今週の評価",
  'claude -p "返品を丁寧に案内" --model opus',
];
const ID = "claude-opus-5-5";
const ROWS = [340, 700];
const ROBOT_X = 1290;
const TAG_X = 1510;

export default function AliasAndId({ beats }: MotionProps) {
  const time = useTime();
  const at = useBeats(beats, [2.2, 1.8, 2.6, 2.6, 2.4, 2.4, 2.2, 2.2, 2.6]);
  const row = (i: number) => progress(at(i), 0, 0.5);
  const swap1 = progress(at(5), 0.2, 0.4);
  const swap2 = progress(at(6), 0.2, 0.4);
  const hue = -100 * progress(at(3), 0, 0.8) * (1 - progress(at(7), 0, 0.8));
  const differ = progress(at(3), 0.5, 0.4) * (1 - progress(at(8), 0, 0.3));
  const same = progress(at(8), 0.1, 0.4);
  const tagFocus2 = progress(at(2), 0, 0.3) * (1 - progress(at(3), 0, 0.2));
  const idFocus = progress(at(7), 0.3, 0.3) * (1 - progress(at(8), 0, 0.2));
  const markFocus = Math.max(
    progress(at(4), 0, 0.3) * (1 - progress(at(5), 0, 0.2)),
    progress(at(8), 0.3, 0.3),
  );
  const swaps = [swap1, swap2];
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={330}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [3] },
          { at: beats[4].start, lines: [1, 3] },
          { at: beats[5].start, lines: [1] },
          { at: beats[6].start, lines: [3] },
          { at: beats[8].start, lines: [1, 3] },
        ]}
        underlines={[
          { line: 1, text: "opus", color: colors.alias, from: beats[0].start, to: beats[5].start },
          { line: 3, text: "opus", color: colors.alias, from: beats[1].start, to: beats[6].start },
          { line: 1, text: ID, color: colors.id, from: beats[5].start },
          { line: 3, text: ID, color: colors.id, from: beats[6].start },
        ]}
        swaps={[
          { line: 1, to: `claude -p "返品を案内して" --model ${ID}`, at: beats[5].start },
          { line: 3, to: `claude -p "返品を丁寧に案内" --model ${ID}`, at: beats[6].start },
        ]}
      />
      {ROWS.map((y, i) => (
        <g key={y}>
          <Appear x={1100} y={y + 12} amount={row(i)}>
            <text fontSize={38} fontWeight={700} fill={colors.ink}>
              {i === 0 ? "先週" : "今週"}
            </text>
          </Appear>
          <Robot x={ROBOT_X} y={y} size={240} hue={i === 1 ? hue : 0} amount={row(i)} />
          <Arrow x1={TAG_X - 10} y1={y} x2={ROBOT_X + 95} y2={y} amount={row(i)} />
          <Tag
            x={TAG_X}
            y={y}
            text="opus"
            fill={colors.alias}
            amount={row(i)}
            opacity={1 - swaps[i]}
            focus={i === 1 ? tagFocus2 : 0}
          />
          <Tag
            x={TAG_X}
            y={y}
            text={ID}
            fill={colors.id}
            amount={swaps[i]}
            focus={i === 1 ? idFocus : 0}
          />
        </g>
      ))}
      <Appear x={ROBOT_X} y={520} amount={Math.max(differ, same)}>
        <text
          textAnchor="middle"
          fontSize={84}
          fontWeight={700}
          fill={same > 0 ? colors.id : colors.accent}
        >
          {same > 0.5 ? "＝" : "≠"}
        </text>
        <Ring x={-58} y={-70} width={116} height={100} radius={50} amount={markFocus} />
      </Appear>
    </Stage>
  );
}
