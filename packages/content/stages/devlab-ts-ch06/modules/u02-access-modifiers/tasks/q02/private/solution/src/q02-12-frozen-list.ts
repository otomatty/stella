// 問12 FrozenList(items: readonly string[])。受け取った配列のコピーを private に持つ。at(i) で i 番目（なければ undefined）、size() で数を返す
//     例: new FrozenList(["a", "b"]).at(1) → "b"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
// 作った後に値を変えないフィールドには readonly を付けてください。
export class FrozenList {
  private readonly items: string[];

  constructor(items: readonly string[]) {
    this.items = [...items];
  }

  at(i: number): string | undefined {
    return this.items[i];
  }

  size(): number {
    return this.items.length;
  }

  copy(start = 0, count?: number): string[] {
    return this.items.slice(start, count === undefined ? undefined : start + count);
  }
}
