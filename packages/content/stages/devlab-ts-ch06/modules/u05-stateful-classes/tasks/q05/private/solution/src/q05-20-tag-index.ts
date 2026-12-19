// 問20 TagIndex。tag(item, label) で item にタグを付ける（同じタグは1回だけ。何も返さない）。itemsWith(label) でそのタグの付いた item を、付けた順に返す。tagsOf(item) でその item のタグを返す
//     例: tag("記事1", "TS")、tag("記事2", "TS") → itemsWith("TS") は ["記事1", "記事2"]
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 中で持つ配列を返すときは、コピーを返してください。
export class TagIndex {
  private pairs: { item: string; label: string }[] = [];

  tag(item: string, label: string): void {
    if (!this.pairs.some((p) => p.item === item && p.label === label)) {
      this.pairs.push({ item, label });
    }
  }

  itemsWith(label: string): string[] {
    return this.pairs.filter((p) => p.label === label).map((p) => p.item);
  }

  tagsOf(item: string): string[] {
    return this.pairs.filter((p) => p.item === item).map((p) => p.label);
  }

  untag(item: string, label: string): void {
    this.pairs = this.pairs.filter((p) => p.item !== item || p.label !== label);
  }
  find(
    required: readonly string[],
    excluded: readonly string[],
  ): { item: string; labels: string[] }[] {
    const out: { item: string; labels: string[] }[] = [];
    const seen: string[] = [];
    for (const { item } of this.pairs) {
      if (seen.includes(item)) {
        continue;
      }
      seen.push(item);
      const labels = this.tagsOf(item);
      if (
        required.every((tag) => labels.includes(tag)) &&
        !excluded.some((tag) => labels.includes(tag))
      ) {
        out.push({ item, labels });
      }
    }
    return out;
  }
}
