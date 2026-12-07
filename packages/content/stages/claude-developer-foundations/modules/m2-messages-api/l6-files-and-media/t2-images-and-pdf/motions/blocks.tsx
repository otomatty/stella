// 文と動きの対応 (左にコード、右に図)。用語の文 (2・4) は共通処理が重ねて出すので、この部品の beats には入らない。
// motion の beats の添字: 0 = 「content に、ブロックを順に並べます。」 1 = 「まず、写真を入れるブロックです。」
//   2 = 「次に、PDF を入れるブロックです。」 3 = 「最後に、質問を text ブロックで添えます。」 4 = 「3 つのブロックが、1 つの質問としてそろいました。」
// 0 1 行目を明るくする。右に 3 つの札の枠 (空) が順に出る。
// 1 2 行目を明るくし image に青の下線。青い image の札に写真が入る。
// (用語 image の幕)
// 2 3 行目を明るくし document に紫の下線。紫い document の札に PDF が入る。
// (用語 document の幕)
// 3 4 行目を明るくし text に黒の下線。text の札に質問が出る。
// 4 2〜4 行目を明るくする。3 つの札を、ピンクの枠が順になぞる。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { colors, progress, Stage, useBeats, useTime } from "./lib/kit";
import { BlockTile, PdfSheet, PhotoCard } from "./lib/tiles";

const lines = [
  "const content = [",
  '  { type: "image", source: photoSource },',
  '  { type: "document", source: pdfSource },',
  '  { type: "text", text: "この傷は返品できますか" },',
  "];",
];
const Y = [340, 560, 780];

export default function Blocks({ beats }: MotionProps) {
  const time = useTime();
  const at = useBeats(beats, [2.4, 3.0, 3.0, 3.0, 4.0]);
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
          { at: beats[0].start, lines: [0] },
          { at: beats[1].start, lines: [1] },
          { at: beats[2].start, lines: [2] },
          { at: beats[3].start, lines: [3] },
          { at: beats[4].start, lines: [1, 2, 3] },
        ]}
        underlines={[
          { line: 1, text: "image", color: colors.blue, from: beats[1].start },
          { line: 2, text: "document", color: colors.violet, from: beats[2].start },
          { line: 3, text: "text", color: colors.ink, nth: 0, from: beats[3].start },
        ]}
      />
      <BlockTile
        kind="image"
        x={1450}
        y={Y[0]}
        amount={progress(at(0), 0.4, 0.4)}
        frame={progress(at(4), 0.4, 0.3) * (1 - progress(at(4), 1.6, 0.3))}
      >
        <PhotoCard x={190} y={0} scale={0.55} amount={progress(at(1), 0.3, 0.5)} />
      </BlockTile>
      <BlockTile
        kind="document"
        x={1450}
        y={Y[1]}
        amount={progress(at(0), 0.9, 0.4)}
        frame={progress(at(4), 1.6, 0.3) * (1 - progress(at(4), 2.8, 0.3))}
      >
        <PdfSheet x={200} y={0} scale={0.42} amount={progress(at(2), 0.3, 0.5)} />
      </BlockTile>
      <BlockTile
        kind="text"
        x={1450}
        y={Y[2]}
        amount={progress(at(3), 0, 0.4)}
        frame={progress(at(4), 2.8, 0.3)}
      />
    </Stage>
  );
}
