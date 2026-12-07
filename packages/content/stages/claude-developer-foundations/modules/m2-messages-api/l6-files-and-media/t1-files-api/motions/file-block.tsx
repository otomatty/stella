// 文と動きの対応 (左にコード、右に図)
// 0 「コードでは、PDF を渡すブロックは type が document です。」2 行目を明るくし document に紫の下線。右に紫の「document」ブロック。
// 1 「source の type を file にして、file_id を書きます。」3 行目を明るくし file_id に青の下線。ブロックの中に青い file_id の札。
// 2 「書く file_id は、上げたときに返った id です。」uploadedFile.id に青の下線。ブロックの下に「上げたときの id」の札。
// 3 「質問が変わっても、同じブロックを使えます。」ブロックから 3 つの質問の札へ矢印。
// 4 「PDF を 1 回上げるだけで、何度でも質問できます。」3〜4 行目。3 つの質問の札に file_id が入る。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Appear,
  Arrow,
  colors,
  PdfSheet,
  Pill,
  progress,
  Stage,
  useBeats,
  useTime,
} from "./lib/kit";

const lines = [
  "const block = {",
  '  type: "document",',
  '  source: { type: "file", file_id: uploadedFile.id },',
  "};",
];
const XS = [1250, 1490, 1730];

export default function FileBlock({ beats }: MotionProps) {
  const time = useTime();
  const at = useBeats(beats, [3.2, 3.4, 3.4, 2.6, 3.0]);
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={330}
        width={1010}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[0].start, lines: [1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [0, 1, 2, 3] },
          { at: beats[4].start, lines: [2] },
        ]}
        underlines={[
          { line: 1, text: "document", color: colors.violet, from: beats[0].start },
          {
            line: 2,
            text: "file_id",
            color: colors.blue,
            from: beats[1].start,
            to: beats[2].start,
          },
          { line: 2, text: "uploadedFile.id", color: colors.blue, from: beats[2].start },
        ]}
      />
      <Appear x={1490} y={400} amount={progress(at(0), 0.1, 0.5)}>
        <rect
          x={-300}
          y={-110}
          width={600}
          height={220}
          rx={22}
          fill="white"
          stroke={colors.violet}
          strokeWidth={6}
        />
        <text
          x={-270}
          y={-50}
          fontSize={32}
          fontWeight={700}
          fontFamily="'JetBrains Mono', monospace"
          fill={colors.violet}
        >
          document
        </text>
      </Appear>
      <PdfSheet
        x={1290}
        y={420}
        scale={0.42}
        color={colors.violet}
        amount={progress(at(0), 0.5, 0.4)}
        opacity={1 - progress(at(1), 0, 0.4)}
      />
      <Pill
        x={1490}
        y={420}
        text="file_id"
        color={colors.blue}
        solid
        font={32}
        mono
        amount={progress(at(1), 0.3, 0.4)}
      />
      <Pill
        x={1490}
        y={565}
        text="上げたときの id"
        color={colors.blue}
        font={26}
        amount={progress(at(2), 0.3, 0.4)}
      />
      {XS.map((x, i) => (
        <g key={x}>
          <Arrow
            from={{ x: 1490, y: 600 }}
            to={{ x, y: 690 }}
            color={colors.blue}
            draw={progress(at(3), i * 0.3, 0.5)}
            width={5}
          />
          <Appear x={x} y={790} amount={progress(at(3), 0.3 + i * 0.3, 0.4)}>
            <rect x={-105} y={-75} width={210} height={150} rx={16} fill={colors.gray} />
            <text y={-22} textAnchor="middle" fontSize={30} fontWeight={600} fill={colors.ink}>
              {`質問 ${i + 1}`}
            </text>
          </Appear>
          <Pill
            x={x}
            y={810}
            text="file_id"
            color={colors.blue}
            solid
            font={24}
            mono
            amount={progress(at(4), i * 0.3, 0.4)}
          />
        </g>
      ))}
    </Stage>
  );
}
