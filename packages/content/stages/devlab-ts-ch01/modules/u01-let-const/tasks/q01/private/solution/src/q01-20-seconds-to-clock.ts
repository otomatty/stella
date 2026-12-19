// 問20 秒を「時:分:秒」の形（それぞれ2桁）にする
//     例: secondsToClock(3723) → "01:02:03"
export function secondsToClock(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const hours = String(h).padStart(2, "0");
  const minutes = String(m).padStart(2, "0");
  const secs = String(s).padStart(2, "0");
  return `${hours}:${minutes}:${secs}`;
}

export function elapsedClock(start: number, end: number): string {
  let seconds = end - start;
  if (seconds < 0) {
    seconds += 86400;
  }
  return secondsToClock(seconds);
}
