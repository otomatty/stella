// 問15 Timer(seconds) の label() は "60秒"。Timer を継承した Countdown の label() は "残り60秒"
//     例: new Countdown(60).label() → "残り60秒"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
export class Timer {
  constructor(readonly seconds: number) {}

  label(): string {
    return `${this.seconds}秒`;
  }
}

export class Countdown extends Timer {
  override label(): string {
    return `残り${super.label()}`;
  }
}

export function within(timers: readonly Timer[], limit: number): string[] {
  return timers
    .filter((t) => t.seconds <= limit)
    .sort((a, b) => a.seconds - b.seconds)
    .map((t) => t.label());
}
