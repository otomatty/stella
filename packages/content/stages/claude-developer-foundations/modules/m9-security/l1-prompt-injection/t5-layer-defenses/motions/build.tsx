// 文と動きの対応 (組み立てる 1。入口と処理)
// 0 「守りを、入口・処理・出口の三つに分けて組み立てます。」点線の箱が 3 つ出る。
// 1 「入口では、ふるい分けで、危ない入力を止めます。」入口の箱が青になり「ふるい分け」。
// 2 「処理では、外の文章を tool_result に入れ、権限を絞ります。」処理の箱が青になる。
import type { MotionProps } from "../../../../../../../remotion/motions";
import { LayersScene } from "./lib/layers-scene";

export default function Build({ beats }: MotionProps) {
  return <LayersScene beats={beats} phase={1} />;
}
