// 問17 LapTimer。start(t) で計測を始める（何も返さない）。lap(t) で前回（start か lap）からの差を返す。laps() でそれまでの差の配列を返す
//     例: start(1000)、lap(1500)、lap(1800) → laps() は [500, 300]
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 中の配列のコピーを返してください。
export class LapTimer {
  private last = 0;
  private records: number[] = [];

  start(t: number): void {
    this.last = t;
    this.records = [];
  }

  lap(t: number): number {
    const diff = t - this.last;
    this.last = t;
    this.records.push(diff);
    return diff;
  }

  laps(): number[] {
    return [...this.records];
  }

  measure(clock: Clock, jobs: readonly (() => void)[]): number[] {
    this.start(clock.now());
    for (const job of jobs) {
      job();
      this.lap(clock.now());
    }
    return this.laps();
  }
}

export interface Clock {
  now(): number;
}
