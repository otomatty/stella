// 問11 interface Vehicle（wheels: number、move(): string）と、それを実装する class Bike（wheels は 2、move は "スイスイ"）と class Car（wheels は 4、move は "ブーン"）を書く
//     例: new Car().move() → "ブーン"
// 型は interface で宣言し、クラスには implements Vehicle を付けてください。
// 引数と戻り値には型注釈を付けてください。
export interface Vehicle {
  wheels: number;
  move(): string;
}

export class Bike implements Vehicle {
  wheels = 2;

  move(): string {
    return "スイスイ";
  }
}

export class Car implements Vehicle {
  wheels = 4;

  move(): string {
    return "ブーン";
  }
}

export function moves(vehicles: readonly Vehicle[], minWheels: number): string[] {
  return vehicles.filter((v) => v.wheels >= minWheels).map((v) => v.move());
}
