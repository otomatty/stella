// 問14 NumberCache。値の入れ物 { [key: string]: number } は private（初期値 {}）。set(key, value)（何も返さない）、get(key)（なければ undefined）、has(key)（あれば true）
//     例: set("a", 1) の後の has("a") → true
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
export class NumberCache {
  private data: { [key: string]: number } = {};

  set(key: string, value: number): void {
    this.data[key] = value;
  }

  get(key: string): number | undefined {
    return this.data[key];
  }

  has(key: string): boolean {
    return this.data[key] !== undefined;
  }

  getOrSet(key: string, create: (key: string) => number): number {
    const value = this.get(key);
    if (value !== undefined) {
      return value;
    }
    const x = create(key);
    this.set(key, x);
    return x;
  }
}
