import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, Note, progress, Stage, useBeats } from "./lib/kit";

export const OPTIONS = [
  { id: "A", lines: ["もっと大きい枠のモデルに替えて、", "全部を入れ続ける"] },
  { id: "B", lines: ["規則集の場所だけを system に入れ、", "必要な章を道具で読ませる"] },
  { id: "C", lines: ["見落とした規則を、例外として", "system に書き足していく"] },
];

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Note
        x={60}
        y={180}
        w={780}
        title="注文サポートの規則集"
        lines={["規則集は 200 ページ"]}
        amount={progress(at(0), 0, 0.4)}
      />
      <Note
        x={60}
        y={380}
        w={780}
        lines={["毎回すべてを system に入れる", "古い規則を見落とすようになった"]}
        amount={progress(at(1), 0, 0.4)}
      />
      <Note
        x={60}
        y={600}
        w={780}
        lines={["1 回で使う章は、1 つか 2 つ"]}
        amount={progress(at(2), 0, 0.4)}
      />
      <Choices options={OPTIONS} amounts={[0, 1, 2].map((i) => progress(at(3), i * 0.55, 0.4))} />
    </Stage>
  );
}
