// 文と動きの対応 (左にコード、右に 1〜3 回目のリクエストの行。行は [時刻][規則] → 直すと [規則][時刻と質問])
// 0 「コードでは、先頭に、いまの時刻を入れました。」4 行目を明るくし ${now} に紫の下線。1 回目の行に紫の時刻 (12:00)。
// 1 「時刻と規則を、ひとつの text にまとめています。」4 行目のまま ${rules} に青の下線。青の規則が時刻の右に出る。
// 2 「cache_control は、その text の最後に付いています。」5 行目を明るくし、時刻と規則をピンクの破線で囲む。
// 3 「1 回目は、時刻と規則が、キャッシュに書き込まれます。」1 回目の行の右に「書き込み」。
// 4 「1 分後の 2 回目は、時刻が変わっています。」2 回目の行 (12:01)。時刻の札をピンクの枠で囲む。
// 5 「時刻が先頭にあるので、前半が、1 回目と一致しません。」2 つの行の間に赤い ✕。
// 6 「そのため、読み込めず、また書き込みになります。」2 回目の行の右に「書き込み」。
// 7 「これを繰り返すと、読み込みは一度も起きません。」3 回目の行 (12:02) と「書き込み」。
// 8 「時刻は、後ろに置きます。」4 行目を text: rules, に書き換え、3 行の時刻の札が規則の右へ移る。枠は規則だけになる。
// 9 「時刻は、質問と一緒に、messages に入れます。」8 行目を書き換え、tail に紫の下線。時刻の札が「時刻と質問」になる。
// 10 「前半は毎回同じなので、2 回目から読み込めます。」2・3 回目の「書き込み」が「読み込み」に替わる。
// (11 term「キャッシュの区切り」は部品の beats に入らない)
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, Cross, Focus, Tile } from "./lib/parts";
import { progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";

const LINES = [
  "system: [",
  "  {",
  '    type: "text",',
  "    text: `今は${now}です。${rules}`,",
  '    cache_control: { type: "ephemeral" },',
  "  },",
  "],",
  'messages: [{ role: "user", content: question }],',
];
const ROWS = [250, 490, 730];
const TIMES = ["12:00", "12:01", "12:02"];
const H = 96;
// 直す前: [時刻 1085..1215][規則 1240..1540]。直したあと: [規則 1085..1385][時刻と質問 1420..1650]
const TIME_X = { from: 1150, to: 1535 };
const RULE_X = { from: 1390, to: 1235 };
const TAG_X = 1790;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function FailAndFix({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3, 3.2, 3.4, 3.6, 3.2, 3.8, 3.4, 3.4, 3, 3.6, 3.8]);
  const rowShow = [progress(at(0), 0.3, 0.5), progress(at(4), 0.2, 0.5), progress(at(7), 0.2, 0.5)];
  const ruleShow = [
    progress(at(1), 0.3, 0.5),
    progress(at(4), 0.2, 0.5),
    progress(at(7), 0.2, 0.5),
  ];
  const tagShow = [progress(at(3), 0.3, 0.4), progress(at(6), 0.3, 0.4), progress(at(7), 0.5, 0.4)];
  const frameShow = [progress(at(2), 0, 0.4), progress(at(4), 0.2, 0.5), progress(at(7), 0.2, 0.5)];
  const move = progress(at(8), 0.1, 1.2);
  const merge = progress(at(9), 0.1, 0.8);
  const read = progress(at(10), 0.1, 0.5);
  const timeX = lerp(TIME_X.from, TIME_X.to, move);
  const ruleX = lerp(RULE_X.from, RULE_X.to, move);
  const timeW = lerp(130, 230, merge);
  const lift = -Math.sin(Math.PI * move) * 70;
  // 枠: 直す前は時刻と規則を囲み、直すと規則だけを囲む。
  const frameLeft = 1085;
  const frameWidth = lerp(455, 300, move);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={300}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [3] },
          { at: beats[2].start, lines: [4] },
          { at: beats[3].start, lines: [3, 4] },
          { at: beats[8].start, lines: [3] },
          { at: beats[9].start, lines: [7] },
          { at: beats[10].start, lines: [3, 4, 7] },
        ]}
        underlines={[
          {
            line: 3,
            text: "${now}",
            color: colors.varying,
            from: beats[0].start,
            to: beats[1].start,
          },
          {
            line: 3,
            text: "${rules}",
            color: colors.fixed,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 3, text: "rules", color: colors.fixed, from: beats[8].start, to: beats[9].start },
          {
            line: 7,
            text: "tail",
            color: colors.varying,
            from: beats[9].start,
            to: beats[10].start,
          },
        ]}
        swaps={[
          { line: 3, to: "    text: rules,", at: beats[8].start },
          { line: 7, to: 'messages: [{ role: "user", content: tail }],', at: beats[9].start },
        ]}
      />
      {ROWS.map((y, i) => (
        <g key={y}>
          <Tile
            x={timeX}
            y={y + lift}
            w={timeW}
            h={H}
            fill={colors.varying}
            lines={[merge > 0.5 ? "時刻と質問" : TIMES[i]]}
            font={28}
            mono={merge <= 0.5}
            amount={rowShow[i]}
            focus={i === 1 ? progress(at(4), 0.8, 0.3) * (1 - progress(at(5), 0, 0.3)) : 0}
          />
          <Tile
            x={ruleX}
            y={y}
            w={300}
            h={H}
            fill={colors.fixed}
            lines={["規則"]}
            font={32}
            amount={ruleShow[i]}
          />
          <Focus
            x={frameLeft}
            y={y - H / 2}
            width={frameWidth}
            height={H}
            amount={frameShow[i]}
            dashed
            radius={20}
          />
          <Tile
            x={TAG_X}
            y={y}
            w={170}
            h={64}
            fill={colors.gray}
            lines={["書き込み"]}
            font={26}
            color={colors.ink}
            amount={tagShow[i]}
            opacity={i === 0 ? 1 : 1 - read}
          />
          {i > 0 ? (
            <Tile
              x={TAG_X}
              y={y}
              w={170}
              h={64}
              fill={colors.gray}
              lines={["読み込み"]}
              font={26}
              color={colors.ink}
              amount={read}
            />
          ) : null}
        </g>
      ))}
      <Cross x={1310} y={370} amount={progress(at(5), 0.2, 0.4) * (1 - move)} size={22} />
    </Stage>
  );
}
