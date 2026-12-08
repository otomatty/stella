// 文と動きの対応 (組み立てる 2。出口)
// 0 「出口では、許可リストで、送る先を絞ります。」出口の箱が青になり「許可リスト」。
// 1 (用語) 「三つを重ねる考え方を、多層防御と呼びます。」
import type { MotionProps } from "../../../../../../../remotion/motions";
import { LayersScene } from "./lib/layers-scene";

export default function Exit({ beats }: MotionProps) {
  return <LayersScene beats={beats} phase={2} />;
}
