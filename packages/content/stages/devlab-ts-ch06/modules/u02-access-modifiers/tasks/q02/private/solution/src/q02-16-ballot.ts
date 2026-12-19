// 問16 Ballot。賛成と反対の票数は private（どちらも初期値 0）。yes() と no()（何も返さない）。result() で "賛成" | "反対" | "同数" を返す
//     例: yes() を2回、no() を1回 → result() は "賛成"
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
// 非公開のフィールドには TypeScript の private を使ってください。
export class Ballot {
  private yesCount = 0;
  private noCount = 0;

  yes(): void {
    this.yesCount++;
  }

  no(): void {
    this.noCount++;
  }

  result(): "賛成" | "反対" | "同数" {
    if (this.yesCount > this.noCount) {
      return "賛成";
    }
    if (this.yesCount < this.noCount) {
      return "反対";
    }
    return "同数";
  }

  cast(...votes: ("yes" | "no" | null)[]): ("賛成" | "反対" | "同数")[] {
    const record: ("賛成" | "反対" | "同数")[] = [];
    for (const vote of votes) {
      if (vote === null) {
        continue;
      }
      if (vote === "yes") {
        this.yes();
      } else {
        this.no();
      }
      record.push(this.result());
    }
    return record;
  }
}
