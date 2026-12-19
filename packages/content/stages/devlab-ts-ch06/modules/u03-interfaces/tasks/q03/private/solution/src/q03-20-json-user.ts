// 問20 interface Serializable（serialize(): string）と、それを実装する class JsonUser(name, age) を書く。serialize は JSON.stringify({ name, age }) を返す
//     例: new JsonUser("山田", 30).serialize() → '{"name":"山田","age":30}'
// 型は interface で宣言し、クラスには implements Serializable を付けてください。
// 引数と戻り値には型注釈を付けてください。
export interface Serializable {
  serialize(): string;
}

export class JsonUser implements Serializable {
  constructor(
    readonly name: string,
    readonly age: number,
  ) {}

  serialize(): string {
    return JSON.stringify({ name: this.name, age: this.age });
  }
}

export class TextNote implements Serializable {
  constructor(private readonly text: string) {}
  serialize(): string {
    return this.text.trim();
  }
}
export function exportRows(
  rows: readonly Serializable[],
  allow: (text: string) => boolean,
): string[] {
  const seen: string[] = [];
  const out: string[] = [];
  for (const row of rows) {
    const text = row.serialize();
    if (text === "" || seen.includes(text) || !allow(text)) {
      continue;
    }
    seen.push(text);
    out.push(`${seen.length}: ${text}`);
  }
  return out;
}
