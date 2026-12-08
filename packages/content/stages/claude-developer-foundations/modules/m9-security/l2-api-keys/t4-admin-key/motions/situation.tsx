// 文と動きの対応 (左に運用担当者、右に組織のキーの一覧)。term の文は共通処理が重ねるので beats に入らない。
// 0 「注文サポートの運用担当者が、毎月、キーを棚卸しします。」運用担当者の札 (青) と、組織のキーの箱が出る。
// 1 「組織にあるキーの一覧を、プログラムで調べたいと思います。」担当者から箱へ矢印と「一覧を調べる」の文字。
// (term) 「使うのは、Admin キーという別の種類のキーです。」用語「Admin キー」を中央に出す。
// 2 「このキーは、どこで作り、どこまで使えるのでしょうか。」矢印の下に琥珀のキーの札とピンクの「?」。
//
// 文末の主な矩形 [x, y, 幅, 高さ]
// 運用担当者 中心 [300,480]、箱 [980,220,640,520]、Admin キーの札 中心 [640,720]
import type { MotionProps } from "../../../../../../../remotion/motions";
import {
  Arr,
  Box,
  Chip,
  colors,
  KeyTag,
  Label,
  progress,
  QuestionMark,
  Stage,
  useBeats,
} from "./lib/kit";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 3.4, 3.0]);
  const names = ["要約用のキー", "検証用のキー", "古いキー"];
  return (
    <Stage>
      <Chip
        x={300}
        y={480}
        text="運用担当者"
        color={colors.blue}
        solid
        font={36}
        amount={progress(at(0), 0, 0.4)}
      />
      <Box x={1300} y={480} w={640} h={520} title="組織のキー" amount={progress(at(0), 0.3, 0.5)}>
        {names.map((n, i) => (
          <KeyTag
            key={n}
            x={0}
            y={-60 + i * 130}
            color={colors.muted}
            text={n}
            font={30}
            amount={progress(at(0), 0.7 + i * 0.1, 0.3)}
          />
        ))}
      </Box>
      <Arr
        x1={450}
        y1={480}
        x2={970}
        y2={480}
        color={colors.blue}
        amount={progress(at(1), 0, 0.5)}
      />
      <Label
        x={710}
        y={440}
        text="一覧を調べる"
        font={30}
        color={colors.blue}
        amount={progress(at(1), 0.3, 0.4)}
      />
      <KeyTag
        x={640}
        y={720}
        color={colors.amber}
        text="sk-ant-admin..."
        font={30}
        amount={progress(at(2), 0, 0.4)}
      />
      <QuestionMark x={1000} y={720} size={110} amount={progress(at(2), 0.3, 0.4)} />
    </Stage>
  );
}
