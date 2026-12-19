// 問1 NoteBook。add(text) でメモを足し、その番号（1から）を返す。get(id) でメモを返す（なければ undefined）。count() で数を返す
//     例: add("買い物") → 1、get(1) → "買い物"
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
export class NoteBook {
  private notes: string[] = [];

  add(text: string): number {
    this.notes.push(text);
    return this.notes.length;
  }

  get(id: number): string | undefined {
    return this.notes[id - 1];
  }

  count(): number {
    return this.notes.length;
  }
}
