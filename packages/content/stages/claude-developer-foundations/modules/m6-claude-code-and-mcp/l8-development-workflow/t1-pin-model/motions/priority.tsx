// 文と動きの対応 (当てる。左にコード、右に 3 つの指定の札と、使うモデルの札)
// 0 「設定の model には、opus が書いてあります。」2 行目を明るくし opus に紫の下線。上の札「設定の model」が opus の札つきで出る。
// 1 「環境変数 ANTHROPIC_MODEL には、別の ID が残っています。」4 行目を明るくし ID に灰色の下線。真ん中の札が出る。
// 2 「起動時の --model には、固定したい ID を渡します。」6 行目を明るくし ID に青の下線。下の札が出る。
// 3 「実際に使われるのは、どのモデルでしょうか。」全行を明るくする。「使うモデル」の札に疑問の印。
// 4 「起動時の --model が、いちばん優先されます。」6 行目を明るくし、下の札に ① と矢印。使うモデルに青の ID が入る。
// 5 「次に優先されるのは、環境変数です。」4 行目を明るくし、真ん中の札に ②。
// 6 「設定の model は、その次です。」2 行目を明るくし、上の札に ③。
// 7 「ほかの場所に指定が残っていても、渡した ID が使われます。」6 行目を明るくし、使うモデルの札を囲む。
//
// 主な矩形 [x, y, 幅, 高さ]: 札 [1100,200,760,110]・[1100,350,760,110]・[1100,500,760,110]、使うモデル [1100,700,760,190]。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Card, colors, Question, Ring, Robot, Tag } from "./lib/parts";
import { Appear, progress, Stage, useBeats, useTime } from "./lib/shared";

const LINES = [
  "// 設定ファイルの model",
  '"model": "opus"',
  "// 環境変数",
  "export ANTHROPIC_MODEL=claude-sonnet-5",
  "// 起動時の指定",
  'claude -p "返品を案内して" --model claude-opus-5-5',
];
const OTHER = "claude-sonnet-5";
const ID = "claude-opus-5-5";
const PLACES = [
  { y: 200, label: "設定の model", text: "opus", fill: colors.alias, rank: "③" },
  { y: 350, label: "環境変数", text: OTHER, fill: colors.muted, rank: "②" },
  { y: 500, label: "起動時の --model", text: ID, fill: colors.id, rank: "①" },
];

export default function Priority({ beats }: MotionProps) {
  const time = useTime();
  const at = useBeats(beats, [2.2, 2.6, 2.4, 2.4, 2.4, 2, 2, 2.8]);
  const place = [progress(at(0), 0, 0.5), progress(at(1), 0, 0.5), progress(at(2), 0, 0.5)];
  const rank = [progress(at(6), 0, 0.4), progress(at(5), 0, 0.4), progress(at(4), 0, 0.4)];
  const ask = progress(at(3), 0, 0.4) * (1 - progress(at(4), 0, 0.2));
  const used = progress(at(4), 0.4, 0.4);
  const focus = progress(at(7), 0.2, 0.3);
  return (
    <Stage>
      <CodePane
        lines={LINES}
        x={40}
        y={300}
        width={976}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [3] },
          { at: beats[2].start, lines: [5] },
          { at: beats[3].start, lines: [1, 3, 5] },
          { at: beats[4].start, lines: [5] },
          { at: beats[5].start, lines: [3] },
          { at: beats[6].start, lines: [1] },
          { at: beats[7].start, lines: [5] },
        ]}
        underlines={[
          { line: 1, text: "opus", color: colors.alias, from: beats[0].start },
          { line: 3, text: OTHER, color: colors.muted, from: beats[1].start },
          { line: 5, text: ID, color: colors.id, from: beats[2].start },
        ]}
      />
      {PLACES.map((p, i) => (
        <g key={p.label}>
          <Card x={1100} y={p.y} w={760} h={110} amount={place[i]}>
            <text x={34} y={68} fontSize={30} fontWeight={600} fill={colors.ink}>
              {p.label}
            </text>
          </Card>
          <Tag x={1470} y={p.y + 55} text={p.text} fill={p.fill} amount={place[i]} />
          <Appear x={1060} y={p.y + 55} amount={rank[i]}>
            <circle r={26} fill={colors.accent} />
            <text y={11} textAnchor="middle" fontSize={32} fontWeight={700} fill="white">
              {p.rank}
            </text>
          </Appear>
        </g>
      ))}
      <Arrow x1={1480} y1={622} x2={1480} y2={694} amount={used} />
      <Card x={1100} y={700} w={760} h={190} amount={progress(at(3), 0, 0.5)}>
        <text x={230} y={72} fontSize={30} fontWeight={600} fill={colors.ink}>
          使うモデル
        </text>
      </Card>
      <Appear x={1200} y={795} amount={progress(at(3), 0, 0.5)}>
        <rect x={-85} y={-80} width={170} height={160} rx={18} fill="white" />
      </Appear>
      <Robot x={1200} y={800} size={150} amount={progress(at(3), 0, 0.5)} />
      <Tag x={1330} y={838} text={ID} fill={colors.id} amount={used} />
      <Question x={1640} y={795} amount={ask} />
      <Ring x={1100} y={700} width={760} height={190} radius={22} amount={focus} />
    </Stage>
  );
}
