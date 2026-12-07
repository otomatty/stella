import { progress } from "./shared";

/** 文 k のあいだだけ 1 になる枠の強さ。次の文が始まったら消す。 */
export function pulseOf(at: (index: number) => number, k: number, last = false) {
  const on = progress(at(k), 0.2, 0.3);
  return last ? on : on * (1 - progress(at(k + 1), 0, 0.2));
}
