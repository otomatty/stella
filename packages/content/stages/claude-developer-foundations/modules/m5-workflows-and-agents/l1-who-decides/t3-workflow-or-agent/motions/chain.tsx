// 文と動きの対応 (左にコード、右に図)
// 0 「返信の下書きは、要点を抜き出してから、書きます。」2 行すべてを明るくする。右に「要点を抜き出す」「返信を書く」の札 (紫) と矢印。
// (用語「プロンプトの連鎖」の文は共通処理が重ねて出すので、この部品の beats には入らない。以降の番号は beats の添字)
// 1 「最初の呼び出しの結果を、次の呼び出しに渡しています。」1〜2 行目を明るくし facts に青の下線。矢印の上に「要点」の札。
// 2 「この順番は、前もってコードに書けます。」2 行すべてを明るくし、青の「前もって書ける」の札。
import { CodePane } from "../../../../../../../remotion/lib/code-pane";
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Card } from "./lib/figure";
import { Arrow, Chip, colors } from "./lib/parts";
import { progress, Stage, useBeats, useSeconds } from "./lib/shared";

const code = [
  "const facts = await extractFacts(inquiry);",
  "const draft = await writeDraft(facts);",
];
const X = 1460;

export default function Chain({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 4.0, 3.0]);
  const time = useSeconds();
  return (
    <Stage>
      <CodePane
        lines={code}
        x={24}
        y={440}
        width={976}
        time={time}
        fontSize={32}
        lit={[
          { at: beats[0].start, lines: [0, 1] },
          { at: beats[1].start, lines: [0, 1] },
          { at: beats[2].start, lines: [0, 1] },
        ]}
        underlines={[
          { line: 0, text: "facts", color: colors.app, from: beats[1].start },
          { line: 1, text: "facts", color: colors.app, from: beats[1].start },
        ]}
      />
      <Card
        x={X}
        y={330}
        w={520}
        h={130}
        title="要点を抜き出す"
        sub="Claude"
        color={colors.claude}
        size={36}
        amount={progress(at(0), 0.2, 0.4)}
      />
      <Card
        x={X}
        y={650}
        w={520}
        h={130}
        title="返信を書く"
        sub="Claude"
        color={colors.claude}
        size={36}
        amount={progress(at(0), 0.6, 0.4)}
      />
      <Arrow
        from={{ x: X, y: 405 }}
        to={{ x: X, y: 575 }}
        color={colors.claude}
        draw={progress(at(0), 1.0, 0.5)}
      />
      <Chip
        x={X + 150}
        y={490}
        text="要点"
        color={colors.app}
        solid
        font={28}
        amount={progress(at(1), 0.2, 0.4)}
      />
      <Chip
        x={X}
        y={860}
        text="前もって書ける"
        color={colors.app}
        solid
        amount={progress(at(2), 0.2, 0.4)}
      />
    </Stage>
  );
}
