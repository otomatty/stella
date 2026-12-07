import type { MotionProps } from "../../../../../../../remotion/motions";
import { Choices, Note, progress, Stage, useBeats } from "./lib/kit";
import { OPTIONS } from "./quiz";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats);
  return (
    <Stage>
      <Note x={60} y={180} w={780} title="注文サポートの規則集" lines={["規則集は 200 ページ"]} />
      <Note
        x={60}
        y={380}
        w={780}
        lines={["毎回すべてを system に入れる", "古い規則を見落とすようになった"]}
      />
      <Note
        x={60}
        y={600}
        w={780}
        lines={["1 回で使う章は、1 つか 2 つ"]}
        focus={progress(at(1), 0, 0.3)}
      />
      <Choices
        options={OPTIONS}
        answer={progress(at(0), 0, 0.4)}
        rejects={[progress(at(2), 0, 0.4), 0, progress(at(3), 0, 0.4)]}
      />
    </Stage>
  );
}
