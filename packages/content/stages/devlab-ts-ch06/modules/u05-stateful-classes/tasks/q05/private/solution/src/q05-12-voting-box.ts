// 問12 VotingBox(options: readonly string[])。vote(option) で投票する（選択肢にないものは "選択肢にありません: <option>" の Error。何も返さない）。winner() で最多得票の選択肢を返す（同数なら options の先の方。票がなければ undefined）
//     例: new VotingBox(["A", "B"]) で vote("B") → winner() は "B"
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
export class VotingBox {
  private counts: number[];

  constructor(private readonly options: readonly string[]) {
    this.options = [...options];
    this.counts = options.map(() => 0);
  }

  vote(option: string): void {
    const index = this.options.indexOf(option);
    if (index === -1) {
      throw new Error(`選択肢にありません: ${option}`);
    }
    this.counts[index] = (this.counts[index] ?? 0) + 1;
  }

  winner(): string | undefined {
    let best = -1;
    let bestCount = 0;
    for (const [i, count] of this.counts.entries()) {
      if (count > bestCount) {
        best = i;
        bestCount = count;
      }
    }
    return this.options[best];
  }
}
