// 問18 RateLimiter(max, windowMs)。hit(time) は、time から windowMs ミリ秒前より後（time - windowMs < 記録した時刻）の受け付け回数が max 未満なら、受け付けて true。そうでなければ false
//     例: new RateLimiter(2, 1000) で hit(0)、hit(100) → true、hit(200) → false、hit(1100) → true
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
export class RateLimiter {
  private times: number[] = [];

  constructor(
    private readonly max: number,
    private readonly windowMs: number,
  ) {}

  hit(time: number): boolean {
    this.times = this.times.filter((t) => t > time - this.windowMs);
    if (this.times.length >= this.max) {
      return false;
    }
    this.times.push(time);
    return true;
  }

  run(times: readonly number[], accept: (time: number) => void): number[] {
    const skipped: number[] = [];
    for (const time of times) {
      if (this.hit(time)) {
        accept(time);
      } else {
        skipped.push(time);
      }
    }
    return skipped;
  }
}

export class Gate {
  private readonly gates: { key: string; limiter: RateLimiter }[] = [];
  constructor(
    private readonly max: number,
    private readonly windowMs: number,
  ) {}
  admit(key: string, time: number): boolean {
    let gate = this.gates.find((g) => g.key === key);
    if (gate === undefined) {
      gate = { key, limiter: new RateLimiter(this.max, this.windowMs) };
      this.gates.push(gate);
    }
    return gate.limiter.hit(time);
  }
}
