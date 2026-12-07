import type { MotionProps } from "../../../../../../../remotion/motions";
import { caseEls, choiceLines } from "./lib/case";
import { FigureScene } from "./lib/kit";

export default function Answer2(props: MotionProps) {
  return (
    <FigureScene
      {...props}
      els={caseEls().map((e) => ({ ...e, at: 0 }))}
      choices={{
        lines: choiceLines,
        marks: [
          { index: 1, kind: "ok", at: 0 },
          { index: 0, kind: "ng", at: 2 },
          { index: 2, kind: "ng", at: 3 },
        ],
      }}
    />
  );
}
