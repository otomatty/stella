// 文と動きの対応 (答え)
// 0 「答えは B です。」B に緑の ○。
// 1 「チルダ 2.1.0 は、2.1 系の修正バージョンを受け入れます。」B に「2.1 系の修正」の札。A・C を薄くする。
// 2 「A は、2.1.3 も使えるので、違います。」A に赤の ✕と「2.1.3 も使える」の札。
// 3 「C は、2.1 系の外の 2.0.5 を含むので、違います。」C に赤の ✕と「2.0.5 は範囲の外」の札。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { CHOICES, FACTS } from "./lib/choices";
import { colors, MONO } from "./lib/parts";
import { QuizChoices, QuizHeading } from "./lib/quiz";
import { Appear, progress, Stage, useBeats } from "./lib/shared";

export default function Answer({ beats }: MotionProps) {
  const at = useBeats(beats, [1.2, 4.0, 3.2, 3.8]);
  return (
    <Stage>
      <QuizHeading text="~2.1.0 の範囲に入るのは？" />
      <Appear x={960} y={250}>
        <text textAnchor="middle" fontSize={32} fontFamily={MONO} fill={colors.ink}>
          {FACTS}
        </text>
      </Appear>
      <QuizChoices
        items={CHOICES}
        correct={1}
        mark={[progress(at(2), 0.1, 0.3), progress(at(0), 0, 0.4), progress(at(3), 0.1, 0.3)]}
        tagText={["2.1.3 も使える", "2.1 系の修正", "2.0.5 は範囲の外"]}
        tags={[progress(at(2), 0.3, 0.4), progress(at(1), 0.2, 0.4), progress(at(3), 0.3, 0.4)]}
        dim={[
          progress(at(1), 0, 0.4) * (1 - progress(at(2), 0, 0.3)),
          0,
          progress(at(1), 0, 0.4) * (1 - progress(at(3), 0, 0.3)),
        ]}
      />
    </Stage>
  );
}
