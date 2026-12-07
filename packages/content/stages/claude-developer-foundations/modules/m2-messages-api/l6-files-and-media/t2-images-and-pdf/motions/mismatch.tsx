// 文と動きの対応 (左にコード、右に図)
// 0 「写真を、document ブロックに入れたとします。」1 行目を明るくし document に紫の下線。写真が紫の document の札に入る。
// 1 「ファイルの種類とブロックの種類が合わないと、400 のエラーです。」札が赤の枠になり、赤の「400」と ✕。
// 2 「写真を渡すのは、image ブロックです。」1 行目の document を image に書き換える。写真が青の image の札へ移り、緑の ○。
// 3 「PDF は、document ブロックのままです。」2 行目を明るくし、PDF が紫の document の札に入る。緑の ○。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Circle, colors, Cross, Pill, progress, Stage, useBeats, useTime } from "./lib/kit";
import { BlockTile, PdfSheet, PhotoCard } from "./lib/tiles";

const lines = [
  '{ type: "document", source: photoSource },',
  '{ type: "document", source: pdfSource },',
];
const IMG = { x: 1450, y: 360 };
const DOC = { x: 1450, y: 640 };

export default function Mismatch({ beats }: MotionProps) {
  const time = useTime();
  const at = useBeats(beats, [2.6, 3.4, 2.8, 2.8]);
  const move = progress(at(2), 0.5, 1.0);
  const photoX = 1650;
  const photoY = DOC.y + (IMG.y - DOC.y) * move;
  const bad = progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3));
  return (
    <Stage>
      <CodePane
        lines={lines}
        x={24}
        y={380}
        width={1010}
        fontSize={30}
        time={time}
        lit={[
          { at: beats[0].start, lines: [0] },
          { at: beats[3].start, lines: [1] },
        ]}
        underlines={[
          {
            line: 0,
            text: "document",
            color: colors.violet,
            from: beats[0].start,
            to: beats[2].start,
          },
          { line: 0, text: "image", color: colors.blue, from: beats[2].start },
          { line: 1, text: "document", color: colors.violet, from: beats[3].start },
        ]}
        swaps={[{ line: 0, to: '{ type: "image", source: photoSource },', at: beats[2].start }]}
      />
      <BlockTile kind="image" x={IMG.x} y={IMG.y} amount={progress(at(2), 0, 0.4)} />
      <BlockTile kind="document" x={DOC.x} y={DOC.y} amount={progress(at(0), 0, 0.4)} />
      <g opacity={bad}>
        <rect
          x={DOC.x - 310}
          y={DOC.y - 95}
          width={620}
          height={190}
          rx={24}
          fill="none"
          stroke={colors.red}
          strokeWidth={6}
        />
      </g>
      <PhotoCard x={photoX} y={photoY} scale={0.55} amount={progress(at(0), 0.4, 0.5)} />
      <PdfSheet x={1650} y={DOC.y} scale={0.42} amount={progress(at(3), 0.2, 0.5)} />
      <Pill x={1450} y={830} text="400" color={colors.red} solid font={36} mono amount={bad} />
      <Cross x={1095} y={DOC.y} amount={bad} size={26} />
      <Circle x={1095} y={IMG.y} amount={progress(at(2), 1.5, 0.4)} r={30} />
      <Circle x={1095} y={DOC.y} amount={progress(at(3), 0.6, 0.4)} r={30} />
    </Stage>
  );
}
