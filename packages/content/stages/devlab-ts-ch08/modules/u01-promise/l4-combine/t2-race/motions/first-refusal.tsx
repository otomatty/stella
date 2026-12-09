import type { MotionProps } from "../../../../../../../remotion/motions";
import { BranchRace } from "./first-reply";

export default function FirstRefusal(props: MotionProps) {
  return <BranchRace {...props} failed />;
}
