// 文と動きの対応 (問題)
// 0・1 記録 2 件、2 問いと選択肢が順に出る。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { QuizScene, useBeats } from "./lib/kit";
import { lines, options, question } from "./lib/data";

export default function Quiz({ beats }: MotionProps) {
  const at = useBeats(beats, [4.4, 4.0, 4.4]);
  return <QuizScene at={at} lines={lines} question={question} options={options} />;
}
