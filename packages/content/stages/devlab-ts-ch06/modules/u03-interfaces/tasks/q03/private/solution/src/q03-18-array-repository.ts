// 問18 interface Repository（findById(id: number): string | undefined）と、それを実装する class ArrayRepository(items: readonly string[]) を書く。id は1から数えた番号
//     例: new ArrayRepository(["a", "b"]).findById(2) → "b"
// 型は interface で宣言し、クラスには implements Repository を付けてください。
// 引数と戻り値には型注釈を付けてください。
export interface Repository {
  findById(id: number): string | undefined;
}

export class ArrayRepository implements Repository {
  constructor(private readonly items: readonly string[]) {
    this.items = [...items];
  }

  findById(id: number): string | undefined {
    return this.items[id - 1];
  }
}

export function lookup(
  ids: readonly number[],
  main: Repository,
  backup: Repository,
): (string | undefined)[] {
  return ids.map((id) => main.findById(id) ?? backup.findById(id));
}
