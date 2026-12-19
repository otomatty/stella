// 問12 interface Validator（validate(value: string): boolean）と、それを実装する class MinLength(min) を書く。文字数が min 以上なら true
//     例: new MinLength(3).validate("ab") → false
// 型は interface で宣言し、クラスには implements Validator を付けてください。
// 引数と戻り値には型注釈を付けてください。
export interface Validator {
  validate(value: string): boolean;
}

export class MinLength implements Validator {
  constructor(private readonly min: number) {}

  validate(value: string): boolean {
    return value.length >= this.min;
  }
}

export function validInputs(rules: readonly Validator[], values: readonly string[]): string[] {
  return values.filter((value) => rules.every((rule) => rule.validate(value)));
}
