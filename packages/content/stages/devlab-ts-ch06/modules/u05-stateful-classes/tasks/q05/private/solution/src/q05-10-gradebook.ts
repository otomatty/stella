// 問10 Gradebook。add(student, score)（何も返さない）。average() で平均点（なければ 0）。passed(border) で border 点以上の生徒の名前を、足した順に返す
//     例: add("山田", 80)、add("佐藤", 50) → passed(60) は ["山田"]
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 中で持つ配列を返すときは、コピーを返してください。
export class Gradebook {
  private records: { student: string; score: number }[] = [];

  add(student: string, score: number): void {
    this.records.push({ student, score });
  }

  average(): number {
    if (this.records.length === 0) {
      return 0;
    }
    let total = 0;
    for (const r of this.records) {
      total += r.score;
    }
    return total / this.records.length;
  }

  passed(border: number): string[] {
    return this.records.filter((r) => r.score >= border).map((r) => r.student);
  }
}
