// 文と動きの対応 (左にコード、右に図。リクエストの行は上から 1 回目、キャッシュの箱、2 回目)
// 0 「コードでは、規則は system の text に入れます。」4 行目 (text: rules) を明るくし rules に青の下線。上に青の「規則」が出る。
// 1 「質問は、messages に入れます。」8 行目を明るくし question に紫の下線。青の隣に紫の「質問」が出る。
// 2 「使い回す前半の終わりに、cache_control を付けます。」5 行目を明るくする。青と紫の間にピンクの縦線と cache_control の字。
// 3 「付けたブロックまでが、使い回す前半です。」青の「規則」をピンクの破線で囲み、上に「使い回す前半」。
// 4 「最初のリクエストでは、この前半が、キャッシュに書き込まれます。」箱が出て、規則の写しが入る。矢印と「書き込み」。
// (5 term「キャッシュの書き込み」は部品の beats に入らない)
// 5 「次のリクエストでは、同じ前半を、キャッシュから読み込みます。」2 回目の行が下に出て、箱から青へ矢印と「読み込み」。
// (6 term「キャッシュの読み込み」は部品の beats に入らない)
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, colors, Tile } from "./lib/parts";
import { FIXED, RequestRow } from "./lib/request";
import { Appear, progress, Stage, useBeats } from "./lib/shared";
import { useSeconds } from "./lib/time";

const LINES = [
  "system: [",
  "  {",
  '    type: "text",',
  "    text: rules,",
  '    cache_control: { type: "ephemeral" },',
  "  },",
  "],",
  'messages: [{ role: "user", content: question }],',
];
const ROW1 = 240;
const BOX = { x: 1250, y: 520, w: 340, h: 150 };
const ROW2 = 800;

export default function MarkPrefix({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.2, 2.0, 3.0, 2.6, 3.4, 3.4]);
  const write = progress(at(4), 0, 0.7);
  const read = progress(at(5), 0, 0.7);
  // 前の文の強調 (枠・字・矢印) は、次の文が始まると薄くする。
  const framed = progress(at(3), 0, 0.4) * (1 - progress(at(4), 0, 0.3));
  const writeDim = 1 - 0.65 * progress(at(5), 0, 0.3);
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
          { at: beats[1].start, lines: [7] },
          { at: beats[2].start, lines: [4] },
          { at: beats[3].start, lines: [3, 4] },
          { at: beats[4].start, lines: [4] },
          { at: beats[5].start, lines: [3, 4] },
        ]}
        underlines={[
          { line: 3, text: "rules", color: colors.fixed, from: beats[0].start, to: beats[1].start },
          {
            line: 7,
            text: "question",
            color: colors.varying,
            from: beats[1].start,
            to: beats[2].start,
          },
        ]}
      />
      <RequestRow
        y={ROW1}
        fixed={progress(at(0), 0.2, 0.5)}
        vary={progress(at(1), 0.2, 0.5)}
        bar={progress(at(2), 0.2, 0.4)}
        barLabel
        frame={framed}
      />
      <text
        x={FIXED.x}
        y={ROW1 - 78}
        textAnchor="middle"
        fontSize={28}
        fontWeight={600}
        fill={colors.accent}
        opacity={framed}
      >
        使い回す前半
      </text>
      <Appear x={BOX.x} y={BOX.y} amount={progress(at(4), 0, 0.5)}>
        <rect
          x={-BOX.w / 2}
          y={-BOX.h / 2}
          width={BOX.w}
          height={BOX.h}
          rx={20}
          fill={colors.soft}
          stroke={colors.gray}
          strokeWidth={5}
        />
        <text
          y={-BOX.h / 2 + 38}
          textAnchor="middle"
          fontSize={26}
          fontWeight={600}
          fill={colors.muted}
        >
          キャッシュ
        </text>
      </Appear>
      <Tile
        x={BOX.x}
        y={BOX.y + 22}
        w={300}
        h={64}
        fill={colors.fixed}
        lines={["規則"]}
        font={30}
        amount={progress(at(4), 1.0, 0.5)}
      />
      <g opacity={writeDim}>
        <Arrow x1={BOX.x} y1={ROW1 + 66} x2={BOX.x} y2={BOX.y - BOX.h / 2 - 8} amount={write} />
      </g>
      <Tile
        x={1530}
        y={412}
        opacity={writeDim}
        w={170}
        h={56}
        fill={colors.gray}
        lines={["書き込み"]}
        font={26}
        color={colors.ink}
        amount={progress(at(4), 0.5, 0.4)}
      />
      <Arrow
        x1={BOX.x}
        y1={BOX.y + BOX.h / 2 + 8}
        x2={BOX.x}
        y2={ROW2 - 72}
        amount={read}
        color={colors.fixed}
      />
      <RequestRow
        y={ROW2}
        question="配送の質問"
        fixed={progress(at(5), 0.5, 0.5)}
        vary={progress(at(5), 0.5, 0.5)}
      />
      <Tile
        x={1530}
        y={662}
        w={170}
        h={56}
        fill={colors.gray}
        lines={["読み込み"]}
        font={26}
        color={colors.ink}
        amount={progress(at(5), 0.4, 0.4)}
      />
    </Stage>
  );
}
