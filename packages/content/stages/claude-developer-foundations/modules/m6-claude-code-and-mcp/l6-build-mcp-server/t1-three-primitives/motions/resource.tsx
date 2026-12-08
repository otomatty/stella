import type { MotionProps } from "../../../../../../../remotion/motions";
import { PrimitiveScene } from "./lib/primitive-scene";

export default function ResourceScene(props: MotionProps) {
  return <PrimitiveScene {...props} step={1} />;
}
