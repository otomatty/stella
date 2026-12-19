// 問19 Collection の items（文字列の配列、初期値は []）に、add(item) で足す（何も返さない）。Collection を継承した UniqueCollection の add は、すでにあるものは足さない
//     例: UniqueCollection に add("a") を2回 → items は ["a"]
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// クラスの継承には extends を使ってください。
export class Collection {
  items: string[] = [];

  add(item: string): void {
    this.items.push(item);
  }
}

export class UniqueCollection extends Collection {
  override add(item: string): void {
    if (!this.items.includes(item)) {
      super.add(item);
    }
  }
}

export function appendItems(
  target: Collection,
  accept: (s: string) => boolean,
  ...values: string[]
): string[] {
  const start = target.items.length;
  for (const value of values) {
    const text = value.trim();
    if (text !== "" && accept(text)) {
      target.add(text);
    }
  }
  return target.items.slice(start);
}
