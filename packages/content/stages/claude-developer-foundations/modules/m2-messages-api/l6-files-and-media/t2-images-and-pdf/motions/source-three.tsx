// 文と動きの対応 (左にコード、右に図)
// 0 「ブロックの source には、渡し方が 3 つあります。」3 行すべて明るい。右に 3 枚の札が順に出る。
// 1 「base64 は、ファイルの中身を、リクエストに入れます。」1 行目を明るくし base64 にだいだい色の下線。だいだいの札を囲む。
// 2 「url は、公開している場所を指します。」2 行目を明るくし url に緑の下線。緑の札を囲む。
// 3 「file_id は、Files API に上げたファイルを指します。」3 行目を明るくし file_id に青の下線。青の札を囲む。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, colors, MONO, progress, Stage, useBeats, useTime } from "./lib/kit";

const lines = [
  'source: { type: "base64", media_type, data },',
  'source: { type: "url", url },',
  'source: { type: "file", file_id },',
];
const cards = [
  { name: "base64", desc: "ファイルの中身を、リクエストに入れる", color: colors.amber },
  { name: "url", desc: "公開している場所を指す", color: colors.green },
  { name: "file_id", desc: "Files API に上げたファイルを指す", color: colors.blue },
];
const Y = [340, 540, 740];

export default function SourceThree({ beats }: MotionProps) {
  const time = useTime();
  const at = useBeats(beats, [2.8, 3.4, 2.6, 3.4]);
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={400}
        width={1010}
        fontSize={28}
        time={time}
        lit={[
          { at: beats[1].start, lines: [0] },
          { at: beats[2].start, lines: [1] },
          { at: beats[3].start, lines: [2] },
        ]}
        underlines={[
          { line: 0, text: "base64", color: colors.amber, from: beats[1].start },
          { line: 1, text: "url", color: colors.green, nth: 0, from: beats[2].start },
          { line: 2, text: "file_id", color: colors.blue, from: beats[3].start },
        ]}
      />
      {cards.map((c, i) => {
        const focus = [
          progress(at(1), 0.3, 0.3),
          progress(at(2), 0.3, 0.3),
          progress(at(3), 0.3, 0.3),
        ][i];
        return (
          <g key={c.name}>
            <Appear x={1470} y={Y[i]} amount={progress(at(0), 0.3 + i * 0.5, 0.4)}>
              <rect
                x={-340}
                y={-80}
                width={680}
                height={160}
                rx={20}
                fill="white"
                stroke={c.color}
                strokeWidth={6}
              />
              <text
                x={-308}
                y={-14}
                fontSize={42}
                fontWeight={700}
                fontFamily={MONO}
                fill={c.color}
              >
                {c.name}
              </text>
              <text x={-308} y={46} fontSize={30} fontWeight={600} fill={colors.ink}>
                {c.desc}
              </text>
              <rect
                x={-350}
                y={-90}
                width={700}
                height={180}
                rx={26}
                fill="none"
                stroke={colors.accent}
                strokeWidth={5}
                opacity={focus * (1 - (i === 0 ? 0 : 0))}
              />
            </Appear>
          </g>
        );
      })}
    </Stage>
  );
}
