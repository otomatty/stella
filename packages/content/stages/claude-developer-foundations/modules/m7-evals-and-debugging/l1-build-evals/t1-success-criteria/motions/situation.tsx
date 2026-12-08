// 文と動きの対応 (左に Claude、右に札)
// 0 「注文サポートのプロンプトを、何度も直しました。」Claude が出て、「プロンプトを直した」の札。
// 1 「返答は、良くなった気がします。」「良くなった気がする」の札。
// 2 「いまの基準は、いい回答、という一言だけです。」「基準: いい回答」の札 (ピンクの枠)。
// 3 「どれくらい良くなったのかを、数字で言いたいと思います。」「何 % 良くなった」の札。
// 4 「どうすればよいでしょうか。」ピンクの「?」。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { Appear, Chip, colors, Picture, progress, QuestionMark, Stage, useBeats } from "./lib/kit";

export default function Situation({ beats }: MotionProps) {
  const at = useBeats(beats, [3, 2.4, 3.2, 3.6, 1.6]);
  return (
    <Stage>
      <Picture which="robot" x={470} y={560} size={820} amount={progress(at(0), 0, 0.5)} />
      <Chip
        x={1330}
        y={250}
        text="プロンプトを直した"
        color={colors.claude}
        amount={progress(at(0), 0.8, 0.4)}
        font={40}
      />
      <Chip
        x={1330}
        y={410}
        text="良くなった気がする"
        color={colors.gray}
        amount={progress(at(1), 0.2, 0.4)}
        font={40}
      />
      <Chip
        x={1330}
        y={570}
        text="基準: いい回答"
        color={colors.accent}
        solid
        amount={progress(at(2), 0.2, 0.4)}
        font={40}
      />
      <Appear x={1330} y={730} amount={progress(at(3), 0.2, 0.4)}>
        <text textAnchor="middle" y={16} fontSize={52} fontWeight={700} fill={colors.ink}>
          何 % 良くなった？
        </text>
      </Appear>
      <QuestionMark x={1700} y={420} amount={progress(at(4), 0, 0.4)} />
    </Stage>
  );
}
