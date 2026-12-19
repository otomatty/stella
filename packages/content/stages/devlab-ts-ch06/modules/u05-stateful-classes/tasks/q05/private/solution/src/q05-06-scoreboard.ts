export class Scoreboard {
  private records: { name: string; score: number }[] = [];
  record(name: string, score: number): void {
    const row = this.records.find((r) => r.name === name);
    if (row === undefined) {
      this.records.push({ name, score });
    } else if (score > row.score) {
      row.score = score;
    }
  }
  best(name: string): number | undefined {
    return this.records.find((r) => r.name === name)?.score;
  }
  top(n: number): string[] {
    return [...this.records]
      .sort((a, b) => b.score - a.score)
      .slice(0, n)
      .map((r) => r.name);
  }
}
