// 文と動きの対応 (上にタグで包む方法、下に指示の書き方を似せる方法)
// 0 「ほかに、出力をタグで包むように頼む方法があります。」左に指示の札、右にタグで包んだ応答の札。
// 1 「タグで包ませれば、文章の部分を見分けられます。」応答の札の本文の行をピンクで囲む。
// 2 「もう一つは、指示の書き方を、ほしい出力に似せることです。」下に、記号の多い指示と少ない指示の札が出る。
// 3 「指示の記号を減らすと、出力の記号も減りやすくなります。」それぞれの先に結果の札 (赤と緑) が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Arrow, Card, Chip, Stage, colors, progress, useBeats } from "./lib/kit";

export default function More({ beats }: MotionProps) {
  const at = useBeats(beats, [3.4, 3.2, 3.8, 3.4]);
  return (
    <Stage>
      <Card
        x={520}
        y={230}
        w={640}
        h={190}
        title="指示"
        amount={progress(at(0), 0, 0.4)}
        rows={[
          { text: "文章の部分は、", size: 30 },
          {
            text: "<smoothly_flowing_prose_paragraphs>",
            size: 22,
            mono: true,
            color: colors.assistant,
          },
          { text: "タグの中に書いてください", size: 30 },
        ]}
        center
      />
      <Arrow
        from={{ x: 850, y: 230 }}
        to={{ x: 1000, y: 230 }}
        color={colors.ink}
        draw={progress(at(0), 0.6, 0.4)}
        width={6}
      />
      <Card
        x={1440}
        y={230}
        w={780}
        h={190}
        title="応答"
        amount={progress(at(0), 0.8, 0.4)}
        rows={[
          {
            text: "<smoothly_flowing_prose_paragraphs>",
            size: 22,
            mono: true,
            color: colors.assistant,
          },
          { text: "配送車の点検のため、お届けが遅れています。", size: 28, color: colors.user },
          {
            text: "</smoothly_flowing_prose_paragraphs>",
            size: 22,
            mono: true,
            color: colors.assistant,
          },
        ]}
        frame={progress(at(1), 0.2, 0.4)}
        center
      />
      <Card
        x={520}
        y={650}
        w={640}
        h={150}
        title="記号の多い指示"
        amount={progress(at(2), 0, 0.4)}
        rows={[
          { text: "- 理由を書く", size: 30, mono: true },
          { text: "- 連絡時刻を書く", size: 30, mono: true },
        ]}
      />
      <Card
        x={1440}
        y={650}
        w={780}
        h={150}
        title="記号の少ない指示"
        border={colors.user}
        amount={progress(at(2), 0.6, 0.4)}
        rows={[{ text: "理由を述べてから、連絡時刻を書いてください。", size: 28 }]}
        center
      />
      <Arrow
        from={{ x: 520, y: 740 }}
        to={{ x: 520, y: 840 }}
        color={colors.ink}
        draw={progress(at(3), 0, 0.4)}
        width={6}
      />
      <Chip
        x={520}
        y={880}
        text="出力にも記号が出やすい"
        color={colors.error}
        font={28}
        amount={progress(at(3), 0.3, 0.4)}
      />
      <Arrow
        from={{ x: 1440, y: 740 }}
        to={{ x: 1440, y: 840 }}
        color={colors.ink}
        draw={progress(at(3), 0.2, 0.4)}
        width={6}
      />
      <Chip
        x={1440}
        y={880}
        text="出力の記号も減りやすい"
        color={colors.ok}
        font={28}
        amount={progress(at(3), 0.5, 0.4)}
      />
    </Stage>
  );
}
