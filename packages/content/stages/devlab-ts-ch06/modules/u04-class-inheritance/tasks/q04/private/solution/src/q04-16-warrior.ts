// 問16 Character(hp) の damage(n) は hp を n 減らす（0 より小さくしない。何も返さない）。hp は外から読める。Character を継承した Warrior の damage(n) は、半分（切り捨て）しか減らない
//     例: new Warrior(100) に damage(30) → hp は 85
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
export class Character {
  constructor(public hp: number) {}

  damage(n: number): void {
    this.hp = Math.max(this.hp - n, 0);
  }
}

export class Warrior extends Character {
  override damage(n: number): void {
    super.damage(Math.floor(n / 2));
  }
}

export function battle(group: readonly Character[], ...hits: number[]): number[][] {
  return hits.map((n) =>
    group.map((unit) => {
      unit.damage(n);
      return unit.hp;
    }),
  );
}
