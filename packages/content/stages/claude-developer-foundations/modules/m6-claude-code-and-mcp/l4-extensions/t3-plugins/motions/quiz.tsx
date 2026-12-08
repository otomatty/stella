// 文と動きの対応 (問題)
// 0 「依存の範囲を、チルダ 2.1.0 と書きました。」問いの文が出る。
// 1 「公開されているのは、2.0.5、2.1.0、2.1.3、2.2.0 です。」公開バージョンの一覧が出る。選択肢 A が出る。
// 2 「最も適切な組み合わせは、どれでしょうか。」選択肢 B・C が出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CHOICES, FACTS } from "./lib/choices";
import { colors, MONO } from "./lib/parts";
import { QuizChoices, QuizHeading } from "./lib/quiz";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.0, 4.4, 2.8]);
  return (
    <Stage>
      <QuizHeading text="~2.1.0 の範囲に入るのは？" amount={progress(at(0), 0, 0.45)} />
      <Appear x={960} y={250} amount={progress(at(1), 0, 0.45)}>
        <text textAnchor="middle" fontSize={32} fontFamily={MONO} fill={colors.ink}>
          {FACTS}
        </text>
      </Appear>
      <QuizChoices
        items={CHOICES}
        correct={1}
        amounts={[progress(at(1), 1.0, 0.45), progress(at(2), 0, 0.45), progress(at(2), 0.5, 0.45)]}
      />
    </Stage>
  );
}
