// 文と動きの対応 (問題)
// 0・1 状況の 2 行、2 問いと選択肢が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { QuizScene, useBeats } from "./lib/kit";
import { lines, options, question } from "./lib/data";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [3.8, 2.4, 3.2]);
  return <QuizScene at={at} lines={lines} question={question} options={options} />;
}
