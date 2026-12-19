// 問10 interface KeyValueStore（get(key: string): string | undefined、set(key: string, value: string): void）と、それを実装する class MemoryStore を書く
//     例: set("a", "1") の後の get("a") → "1"
// 型は interface で宣言し、クラスには implements KeyValueStore を付けてください。
// 引数と戻り値には型注釈を付けてください。
export interface KeyValueStore {
  get(key: string): string | undefined;
  set(key: string, value: string): void;
}

export class MemoryStore implements KeyValueStore {
  private data: { [key: string]: string } = {};

  get(key: string): string | undefined {
    return this.data[key];
  }

  set(key: string, value: string): void {
    this.data[key] = value;
  }
}

export function copyKeys(from: KeyValueStore, to: KeyValueStore, keys: readonly string[]): number {
  let count = 0;
  for (const key of keys) {
    const value = from.get(key);
    if (value !== undefined) {
      to.set(key, value);
      count++;
    }
  }
  return count;
}
