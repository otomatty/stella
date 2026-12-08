// 文と動きの対応 (左にコード、右に検索の図。コードの枠は [60,300,940,~400]、1 行 45px)
// 0 「意味の近さで探すだけでは、型番のような語を取りこぼします。」上に質問の札「AX-204 の保証期間は?」、下に候補の 4 行が出る (1 行目は別の型番)。
// 1 「語の一致で探す BM25 は、型番を正確に見つけます。」橙の札「BM25」が付き、AX-204 の 2 行に橙の帯が付く。
// 2 「候補は、質問との関係で並べ直します。」橙の 2 行が上に入れ替わり、ほかは薄くなる。
// 3 「選んだ箇所は、search_result ブロックで渡します。」コードの全行を明るくし、上位 2 行からコードへ青の矢印が伸びる。
// 4 「citations を有効にすれば、検索結果にも引用が付きます。」コードの 6 行目を明るくし、citations に紫の下線。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Bubble, colors, Pill } from "./lib/kit";
import { Appear, progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "{",
  '  "type": "search_result",',
  '  "source": "kb://ax-204-manual",',
  '  "title": "AX-204 の取扱説明書",',
  '  "content": [{ "type": "text", ... }],',
  '  "citations": { "enabled": true }',
  "}",
];
const rows = [
  { text: "AX-240 の取扱説明書", hit: false },
  { text: "AX-204 の取扱説明書", hit: true },
  { text: "AX-402 の取扱説明書", hit: false },
  { text: "AX-204 の保証書", hit: true },
];
const X = 1440;
const Y0 = 400;
const GAP = 100;

export default function Retrieve({ beats }: MotionProps) {
  const time = useSeconds();
  const at = useBeats(beats, [3.4, 3.4, 2.6, 3.0, 3.4]);
  const sort = progress(at(2), 0.2, 0.6);
  const band = progress(at(1), 0.4, 0.4);
  // 並べ替えのあとの順: hit の行が先頭
  const order = [2, 0, 3, 1];
  return (
    <Stage>
      <text x={60} y={250} fontSize={26} fill={colors.ink}>
        検索結果として渡す形
      </text>
      <CodePane
        lines={code}
        x={60}
        y={280}
        width={940}
        fontSize={34}
        time={time}
        lit={[
          { at: beats[3].start, lines: [0, 1, 2, 3, 4, 5, 6] },
          { at: beats[4].start, lines: [5] },
        ]}
        underlines={[
          { line: 5, text: '"citations"', color: colors.violet, from: beats[4].start + 0.5 },
        ]}
      />
      <Appear x={X} y={190} amount={progress(at(0), 0, 0.45)}>
        <Bubble width={620} lines={["AX-204 の保証期間は?"]} font={30} />
      </Appear>
      {rows.map((row, i) => {
        const y = Y0 + (i + (order[i] - i) * sort) * GAP;
        const dim = row.hit ? 0 : sort * 0.65;
        return (
          <Appear key={row.text} x={X} y={y} amount={progress(at(0), 0.4 + i * 0.2, 0.4)}>
            <g opacity={1 - dim}>
              <rect
                x={-310}
                y={-38}
                width={620}
                height={76}
                rx={14}
                fill={colors.paper}
                stroke={colors.faint}
                strokeWidth={3}
              />
              {row.hit ? (
                <rect
                  x={-310}
                  y={-38}
                  width={620}
                  height={76}
                  rx={14}
                  fill={colors.amber}
                  opacity={0.25 * band}
                />
              ) : null}
              <text x={-280} y={11} fontSize={30} fill={colors.ink}>
                {row.text}
              </text>
            </g>
          </Appear>
        );
      })}
      <Appear x={1640} y={290} amount={progress(at(1), 0, 0.4)}>
        <Pill text="BM25" color={colors.amber} />
      </Appear>
      <Arrow
        x1={1130}
        y1={Y0}
        x2={1010}
        y2={420}
        amount={progress(at(3), 0, 0.5)}
        color={colors.blue}
      />
    </Stage>
  );
}
