// 問11 Elevator(floors)。最初は1階。goTo(floor) で移動する（1〜floors の外なら "その階はありません" の Error。何も返さない）。current() で今の階、history() で止まった階の配列（最初の1階を含む）を返す
//     例: new Elevator(5) で goTo(3) → history() は [1, 3]
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 中の配列のコピーを返してください。
export class Elevator {
  private stops: number[] = [1];

  constructor(private readonly floors: number) {}

  goTo(floor: number): void {
    if (floor < 1 || floor > this.floors) {
      throw new Error("その階はありません");
    }
    this.stops.push(floor);
  }

  current(): number {
    return this.stops[this.stops.length - 1] ?? 1;
  }

  history(): number[] {
    return [...this.stops];
  }

  visit(stops: readonly number[], reject: (n: number) => void): number {
    for (const n of stops) {
      try {
        this.goTo(n);
      } catch {
        reject(n);
      }
    }
    return this.current();
  }
}
