// 文と動きの対応 (左にコード、右に図)。用語の文 (1・4) は共通処理が重ねて出すので、この部品の beats には入らない。
// motion の beats の添字: 0 = 「規約の PDF を、Anthropic の保管場所に上げます。」 1 = 「上げると、返事が届きます。」
//   2 = 「返事の id が、上げたファイルの番号です。」 3 = 「PDF の代わりに、この番号で指せます。」
// 0 PDF が右の箱 (保管場所) へ入る。
// (用語 Files API の幕のあと) 1 箱の名前が Files API になり、左に返事のコードが出る。
// 2 2 行目を明るくし id に青の下線。箱から青い番号の札が出る。
// (用語 file_id の幕のあと) 3 2 行目のまま。番号の札から下のリクエストの札へ矢印、PDF の場所に番号が入る。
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
  "{",
  '  "id": "file_011CNha8iCJcU1wXNR6q4V8w",',
  '  "type": "file",',
  '  "filename": "document.pdf",',
  '  "mime_type": "application/pdf",',
  "}",
];
const ID = "file_011CNha8iCJcU1wXNR6q4V8w";

export default function UploadId({ beats }: MotionProps) {
  const time = useTime();
  const at = useBeats(beats, [3.4, 2.0, 3.0, 3.4]);
  const fly = progress(at(0), 0.4, 1.4);
  const pdfX = 1230 + (1640 - 1230) * fly;
  return (
    <Stage>
      <g opacity={progress(at(1), 0.1, 0.4)}>
        <CodePane
          lines={lines}
          x={24}
          y={330}
          width={976}
          fontSize={34}
          time={time}
          lit={[{ at: beats[2].start, lines: [1] }]}
          underlines={[{ line: 1, text: '"id"', color: colors.blue, from: beats[2].start }]}
        />
      </g>
      <Appear x={1640} y={400} amount={progress(at(0), 0, 0.4)}>
        <rect x={-190} y={-130} width={380} height={260} rx={22} fill={colors.gray} />
        <text y={-62} textAnchor="middle" fontSize={34} fontWeight={700} fill={colors.ink}>
          {at(1) > 0.05 ? "Files API" : "保管場所"}
        </text>
      </Appear>
      <PdfSheet
        x={pdfX}
        y={430}
        scale={0.8 - 0.25 * fly}
        amount={progress(at(0), 0, 0.4)}
        opacity={1 - progress(at(0), 1.7, 0.4)}
      />
      <PdfSheet x={1640} y={455} scale={0.42} amount={progress(at(0), 2.0, 0.4)} />
      <Pill
        x={1640}
        y={640}
        text={ID}
        color={colors.blue}
        solid
        font={24}
        mono
        amount={progress(at(2), 0.4, 0.5)}
      />
      <Arrow
        from={{ x: 1640, y: 690 }}
        to={{ x: 1640, y: 790 }}
        color={colors.blue}
        draw={progress(at(3), 0, 0.5)}
      />
      <Appear x={1640} y={880} amount={progress(at(3), 0, 0.4)}>
        <rect x={-250} y={-62} width={500} height={124} rx={18} fill={colors.gray} />
        <text x={-220} y={-14} fontSize={28} fontWeight={600} fill={colors.ink}>
          リクエスト
        </text>
        <Pill
          x={30}
          y={24}
          text="file_id"
          color={colors.blue}
          solid
          font={26}
          mono
          amount={progress(at(3), 0.6, 0.4)}
        />
      </Appear>
    </Stage>
  );
}
