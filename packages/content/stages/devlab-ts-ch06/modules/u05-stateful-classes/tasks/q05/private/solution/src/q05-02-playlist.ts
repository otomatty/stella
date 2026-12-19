// 問2 Playlist。add(song) で足す（何も返さない）。next() で先頭から順に曲を返し、最後まで行ったら先頭に戻る。曲がなければ undefined
//     例: add("A")、add("B") → next() は "A"、"B"、"A"…
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
export class Playlist {
  private songs: string[] = [];
  private position = 0;

  add(song: string): void {
    this.songs.push(song);
  }

  next(): string | undefined {
    if (this.songs.length === 0) {
      return undefined;
    }
    const song = this.songs[this.position % this.songs.length];
    this.position++;
    return song;
  }
}
