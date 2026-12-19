// 問15 Journal。行の配列は private（初期値 []）。write(line)（何も返さない）。lines() で行の配列のコピーを返す
//     例: write("a") の後の lines() → ["a"]
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
export class Journal {
  private entries: string[] = [];

  write(line: string): void {
    this.entries.push(line);
  }

  lines(): string[] {
    return [...this.entries];
  }

  search(word: string, limit?: number): string[] {
    return this.lines()
      .filter((x) => x.includes(word))
      .slice(0, limit);
  }
}
