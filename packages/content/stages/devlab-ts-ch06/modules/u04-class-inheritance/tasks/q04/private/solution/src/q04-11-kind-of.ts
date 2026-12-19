// 問11 Creature(name)、それを継承した Fish と Bird を書き、関数 kindOf(creature: Creature) で Fish なら "魚"、Bird なら "鳥"、それ以外は "その他" を返す（instanceof を使う）
//     例: kindOf(new Bird("ピーちゃん")) → "鳥"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
export class Creature {
  constructor(readonly name: string) {}
}

export class Fish extends Creature {}

export class Bird extends Creature {}

export function kindOf(creature: Creature): "魚" | "鳥" | "その他" {
  if (creature instanceof Fish) {
    return "魚";
  }
  if (creature instanceof Bird) {
    return "鳥";
  }
  return "その他";
}

export function animalName(c: Creature): string {
  return `${kindOf(c)}: ${c.name}`;
}
