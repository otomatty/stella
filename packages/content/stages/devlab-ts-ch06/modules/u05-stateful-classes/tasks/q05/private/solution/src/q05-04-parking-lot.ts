// 問4 ParkingLot(capacity)。park(car) で停める。空きがなければ false、停められたら true。leave(car) で出る（何も返さない）。free() で空きの数を返す
//     例: new ParkingLot(1) で park("A") → true、park("B") → false
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
export class ParkingLot {
  private cars: string[] = [];

  constructor(private readonly capacity: number) {}

  park(car: string): boolean {
    if (this.cars.length >= this.capacity || this.cars.includes(car)) {
      return false;
    }
    this.cars.push(car);
    return true;
  }

  leave(car: string): void {
    this.cars = this.cars.filter((c) => c !== car);
  }

  free(): number {
    return this.capacity - this.cars.length;
  }
}
