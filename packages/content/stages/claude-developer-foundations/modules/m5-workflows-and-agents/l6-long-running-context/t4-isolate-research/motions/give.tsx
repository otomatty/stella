// 文と動きの対応 (依頼文のカードに項目が増える)
// 0 「調査担当には、親の会話が見えません。」左に親の会話、右に調査担当。間に ✕。
// 1 「必要な前提は、prompt に書いて渡します。」中央に青のカード「prompt」。
// 2 「記録の場所と、調べる期間を書きます。」カードに「記録の場所」「調べる期間」。
// 3 「報告の形も、1 倉庫 1 行と決めます。」カードに「報告は 1 倉庫 1 行」。
// 4 「長い明細は、ファイルに置き、場所だけ返してもらいます。」右に「明細のファイル」の札、報告に「場所だけ」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Blk, colors, Mark, progress, Stage, useBeats } from "./lib/kit";

export default function Brief({ beats }: MotionProps) {
  const at = useBeats(beats);
  const sides = progress(at(0), 0, 0.5);
  const cross = progress(at(0), 0.4, 0.4);
  const card = progress(at(1), 0, 0.5);
  const place = progress(at(2), 0, 0.4);
  const period = progress(at(2), 0.3, 0.4);
  const shape = progress(at(3), 0, 0.4);
  const file = progress(at(4), 0, 0.4);
  const ref = progress(at(4), 0.4, 0.5);
  return (
    <Stage>
      <Blk x={120} y={180} w={420} h={100} lines={["親の会話"]} amount={sides} />
      <Blk
        x={1380}
        y={180}
        w={420}
        h={100}
        lines={["調査担当"]}
        fill={colors.violet}
        ink="white"
        amount={sides}
      />
      <Mark kind="ng" x={960} y={230} amount={cross} size={30} />
      <Blk
        x={560}
        y={400}
        w={800}
        h={80}
        lines={["prompt"]}
        mono
        fill={colors.blue}
        ink="white"
        amount={card}
      />
      <Blk x={560} y={495} w={390} h={80} lines={["記録の場所"]} amount={place} />
      <Blk x={970} y={495} w={390} h={80} lines={["調べる期間"]} amount={period} />
      <Blk x={560} y={590} w={800} h={80} lines={["報告は 1 倉庫 1 行"]} amount={shape} />
      <Blk
        x={1090}
        y={790}
        w={430}
        h={80}
        lines={["明細のファイル"]}
        fill="white"
        stroke={colors.violet}
        ink={colors.violet}
        dashed
        amount={file}
      />
      <Arrow
        from={{ x: 1300, y: 690 }}
        to={{ x: 1300, y: 780 }}
        amount={ref}
        color={colors.violet}
      />
      <Blk x={560} y={790} w={430} h={80} lines={["場所だけ返す"]} amount={ref} />
    </Stage>
  );
}
