// 問16 TodoStore。add(title) で ToDo を足して id（1から）を返す。toggle(id) で完了と未完了を切り替える（なければ "ToDo がありません: <id>" の Error。何も返さない）。remaining() で未完了の数を返す
//     例: add("a")、add("b")、toggle(1) → remaining() は 1
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
export class TodoStore {
  private todos: { id: number; title: string; done: boolean }[] = [];

  add(title: string): number {
    const id = this.todos.length + 1;
    this.todos.push({ id, title, done: false });
    return id;
  }

  toggle(id: number): void {
    const todo = this.todos.find((t) => t.id === id);
    if (todo === undefined) {
      throw new Error(`ToDo がありません: ${id}`);
    }
    todo.done = !todo.done;
  }

  remaining(): number {
    return this.todos.filter((t) => !t.done).length;
  }

  completeWhere(test: (title: string) => boolean): number[] {
    const ids: number[] = [];
    for (const t of this.todos) {
      if (!t.done && test(t.title)) {
        this.toggle(t.id);
        ids.push(t.id);
      }
    }
    return ids;
  }
}
