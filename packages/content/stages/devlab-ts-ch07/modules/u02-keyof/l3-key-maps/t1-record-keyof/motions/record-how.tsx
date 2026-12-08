// 文と動きの対応 (左にコード、右に図)。動画の文は 6 つで、6 つ目 (term) は beats に入らない。
// 0 「コードでは、本の型は Book です。」1〜2 行目を明るくし、Book に青の下線。青い札 Book (四つの枠に名前と型) が出る。
// 1 「見出しをまとめる定数が、LABELS です。」3 行目を明るくし、LABELS に紫の下線。空のすみれ色の札 LABELS が出る。
// 2 「型は、Record に二つの型を渡して書きます。」3 行目の Record<keyof Book, string> に紫の下線。札の題に型が付く。
// 3 「一つ目は、項目の名前を表す keyof Book です。」3 行目の keyof Book に青の下線。LABELS の札に四つの項目名の枠が出る。
// 4 「二つ目は、値の型を表す string です。」3 行目の string に紫の下線。各枠の下に string が付く。
// (term) 「Record は、項目の名前と値の型を渡して、オブジェクトの型を作ります。」画面が暗くなり用語だけが出る。動きなし。
//
// 文末の主な矩形 [x, y, 幅, 高さ] (コードの枠は [24,180,976,446]、1 行 39px)
// 0: Book の札 [1044,170,832,190]。
// 1: 0 に LABELS の札 [1044,420,832,190]。
// 2: 1 の題に ": Record<keyof Book, string>"。
// 3: 枠 [1066,480,170,110]・[1266,480,170,110]・[1466,480,170,110]・[1666,480,170,110] に項目名。
// 4: 3 の枠の下段に string。

import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  BookSlot,
  Canvas,
  CardFrame,
  LabelSlot,
  blue,
  bookNames,
  recordLines,
  useMotionTime,
  violet,
} from "./record-parts";

export default function RecordHow({ beats }: MotionProps) {
  const { time, progress } = useMotionTime(beats, [0.6, 0.6, 0.8, 1.0, 1.0]);
  const book = progress(0);
  const labels = progress(1);
  const kind = progress(2);
  const keys = progress(3);
  const types = progress(4);
  return (
    <Canvas>
      <CodePane
        lines={recordLines}
        x={24}
        y={180}
        width={976}
        fontSize={26}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [2] },
          { at: beats[2].start, lines: [2] },
        ]}
        underlines={[
          { line: 0, text: "Book", color: blue, from: beats[0].start, to: beats[1].start },
          { line: 2, text: "LABELS", color: violet, from: beats[1].start, to: beats[2].start },
          {
            line: 2,
            text: "Record<keyof Book, string>",
            color: violet,
            from: beats[2].start,
            to: beats[3].start,
          },
          { line: 2, text: "keyof Book", color: blue, from: beats[3].start, to: beats[4].start },
          { line: 2, text: "string", color: violet, from: beats[4].start },
        ]}
      />
      <CardFrame y={170} color={blue} name="Book" opacity={book} />
      {bookNames.map((n, i) => (
        <BookSlot key={n} index={i} y={170} opacity={book} />
      ))}
      <CardFrame
        y={420}
        color={violet}
        name="LABELS"
        tail=": Record<keyof Book, string>"
        tailOpacity={kind}
        opacity={labels}
      />
      {bookNames.map((n, i) => (
        <LabelSlot key={n} index={i} y={420} opacity={keys} typeOpacity={types} />
      ))}
    </Canvas>
  );
}
