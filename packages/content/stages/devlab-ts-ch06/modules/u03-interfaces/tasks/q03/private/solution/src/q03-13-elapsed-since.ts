// 問13 interface Clock（now(): number）と、それを実装する class FixedClock(time)（now は常に time を返す）、関数 elapsedSince(clock: Clock, start: number): number（now() - start）を書く
//     例: elapsedSince(new FixedClock(1500), 1000) → 500
// 型は interface で宣言し、クラスには implements Clock を付けてください。
// 引数と戻り値には型注釈を付けてください。
export interface Clock {
  now(): number;
}

export class FixedClock implements Clock {
  constructor(private readonly time: number) {}

  now(): number {
    return this.time;
  }
}

export function elapsedSince(clock: Clock, start: number): number {
  return clock.now() - start;
}

export function measure(clock: Clock, work: () => void): number {
  const start = clock.now();
  work();
  return elapsedSince(clock, start);
}
