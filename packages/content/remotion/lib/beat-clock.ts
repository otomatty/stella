/** 現在のコマから、通常の読み上げ文が始まってからの秒数を求める。開始前は負数。 */
export function beatElapsed(
  beats: readonly { start: number; end: number }[],
  frame: number,
  fps: number,
) {
  return (index: number) => frame / fps - (beats[index]?.start ?? Infinity);
}

/** 文が設計より短いときは、文の開始から動き出すまでの間隔を縮める。 */
export function beatClock(
  beats: readonly { start: number; end: number }[],
  seconds: readonly number[],
) {
  return (i: number, offset = 0) => {
    const { start, end } = beats[i];
    const scale = offset < 0 ? 1 : Math.min(1, (end - start) / seconds[i]);
    return Math.max(0, start + offset * scale);
  };
}
