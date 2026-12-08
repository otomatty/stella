// 文と動きの対応 (左に利用者、右に返信の文と転送先)
// 0 「この受付は、構造化出力を使わず、返信を文章で受け取ります。」青い問い合わせが出て、返信の文の札が出る。
// 1 「ある日、文中で最初に出た窓口に転送して、別の窓口に届きました。」「最初に出た名前」の札から配送窓口へ矢印、赤の✕。
// 2 「どんな返信でも、正しい窓口にだけ転送したいと思います。」返品窓口の札をピンクの点線で囲む。
// 3 「どう読めばよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Customer } from "./lib/customer";
import {
  Appear,
  Arrow,
  Card,
  Chip,
  Mark,
  QuestionMark,
  Stage,
  colors,
  progress,
  useBeats,
} from "./lib/kit";

export default function Want({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 4, 3.6, 1.6]);
  return (
    <Stage>
      <Appear x={480} y={480} amount={progress(at(0), 0, 0.5)}>
        <g transform="translate(-480 -480)">
          <Customer ask={progress(at(0), 0.3, 0.4)} />
        </g>
      </Appear>
      <Card
        x={1300}
        y={250}
        w={840}
        h={170}
        title="Claude の返信"
        amount={progress(at(0), 1.0, 0.4)}
        rows={[
          { text: "最初は配送かと思いましたが、", size: 32 },
          { text: "返品の問い合わせなので、返品窓口です。", size: 32 },
        ]}
      />
      <Chip
        x={1050}
        y={470}
        text="最初に出た名前"
        color={colors.accent}
        font={26}
        amount={progress(at(1), 0, 0.4)}
      />
      <Arrow
        from={{ x: 1050, y: 510 }}
        to={{ x: 1050, y: 620 }}
        color={colors.accent}
        draw={progress(at(1), 0.4, 0.5)}
      />
      <Card
        x={1050}
        y={720}
        w={380}
        h={120}
        amount={progress(at(1), 0.3, 0.4)}
        rows={[{ text: "配送窓口", size: 34, weight: 600 }]}
        center
        border={progress(at(1), 0.9, 0.3) > 0.5 ? colors.error : colors.gray}
      />
      <Mark x={1270} y={720} kind="ng" amount={progress(at(1), 1.0, 0.4)} />
      <Card
        x={1550}
        y={720}
        w={380}
        h={120}
        amount={progress(at(1), 0.3, 0.4)}
        rows={[{ text: "返品窓口", size: 34, weight: 600 }]}
        center
        dashed={progress(at(2), 0, 0.3) > 0.5}
        border={progress(at(2), 0, 0.3) > 0.5 ? colors.accent : colors.gray}
      />
      <QuestionMark x={1790} y={540} amount={progress(at(3), 0, 0.4)} />
    </Stage>
  );
}
