import type { MotionProps } from "../../../../../../../remotion/motions";
import { caseEls, choiceLines } from "./lib/case";
import { FigureScene } from "./lib/kit";

export default function Quiz2(props: MotionProps) {
  const els = caseEls().map((e, i) => ({ ...e, at: [0, 0, 1][i] }));
  return <FigureScene {...props} els={els} choices={{ lines: choiceLines, show: [2, 2, 2] }} />;
}
