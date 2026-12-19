// 問17 Review。評価の配列は private（初期値 []）。add(n) で足す（1〜5 の整数でなければ "評価は1〜5です" の Error。何も返さない）。average() で平均を返す（なければ 0）
//     例: add(4)、add(5) の後の average() → 4.5
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
export class Review {
  private ratings: number[] = [];

  add(n: number): void {
    if (!Number.isInteger(n) || n < 1 || n > 5) {
      throw new Error("評価は1〜5です");
    }
    this.ratings.push(n);
  }

  average(): number {
    if (this.ratings.length === 0) {
      return 0;
    }
    let total = 0;
    for (const r of this.ratings) {
      total += r;
    }
    return total / this.ratings.length;
  }

  collect(values: readonly number[], reject: (n: number) => void): number {
    for (const n of values) {
      try {
        this.add(n);
      } catch {
        reject(n);
      }
    }
    return this.average();
  }
}
