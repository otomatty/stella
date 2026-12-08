import type { MotionProps } from "../../../../../../../remotion/motions";
import { caseEls, choiceLines } from "./lib/case";
import { FigureScene } from "./lib/kit";

export default function Quiz(props: MotionProps) {
  return (
    <FigureScene {...props} els={caseEls(0)} choices={{ lines: choiceLines, show: [2, 2, 2] }} />
  );
}
