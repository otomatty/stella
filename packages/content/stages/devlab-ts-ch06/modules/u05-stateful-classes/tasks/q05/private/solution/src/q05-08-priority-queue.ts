// 問8 PriorityQueue。enqueue(task, priority)（何も返さない）。dequeue() で priority がいちばん大きいタスクを取り出して返す（同じなら先に入れた方）。空なら undefined
//     例: enqueue("a", 1)、enqueue("b", 5) → dequeue() は "b"
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
export class PriorityQueue {
  private tasks: { task: string; priority: number }[] = [];

  enqueue(task: string, priority: number): void {
    this.tasks.push({ task, priority });
  }

  dequeue(): string | undefined {
    let bestIndex = -1;
    for (const [i, entry] of this.tasks.entries()) {
      const best = this.tasks[bestIndex];
      if (best === undefined || entry.priority > best.priority) {
        bestIndex = i;
      }
    }
    const [removed] = this.tasks.splice(bestIndex, 1);
    return removed?.task;
  }
}
