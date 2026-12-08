import type { MotionProps } from "../../../../../../../remotion/motions";
import { PrimitiveScene } from "./lib/primitive-scene";

export default function ToolScene(props: MotionProps) {
  return <PrimitiveScene {...props} step={0} />;
}
