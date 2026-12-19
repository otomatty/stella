// 問3 EventCalendar。add(date, title) で予定を足す（何も返さない）。on(date) でその日の予定の配列を、足した順に返す（なければ []）
//     例: add("2026-12-01", "会議") → on("2026-12-01") は ["会議"]
// クラスが持つデータは private にし、外からはメソッドで読み書きできるようにしてください。
// フィールド、コンストラクタの引数、メソッドの引数と戻り値には型注釈を付けてください。
export class EventCalendar {
  private events: { [date: string]: string[] } = {};

  add(date: string, title: string): void {
    this.events[date] = [...(this.events[date] ?? []), title];
  }

  on(date: string): string[] {
    return [...(this.events[date] ?? [])];
  }
}
