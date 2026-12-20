// 問20 下のクラス Stack を export する
//
// 入力: なし（このファイルのクラス Stack を export する問題）
// 出力: ほかのファイルから import { Stack } で使えるクラス Stack（push・pop・size を持つ）。
// クラスの中身は変えない
// 例:
//   new Stack() で作れる
//   push(1) と push(2) のあと pop() → 2、size → 1
// 条件:
//   - 名前付き export にする
//   - クラスの中身は変えない
// 型 Receipt = { id: string; at: Date; action: "buy" | "undo"; price: number } を名前付きで export
// します。共有ファイルから priceWithTax と formatYen を読み込んでください。
//
// 追加する関数も同じファイルから export します。
// receipts(events: readonly Receipt[]): Map<string, string>
// 入力順に操作し、ローカル日付ごとに Stack を用意します。同じ日の同じ ID の操作は最初の1回だけ。
// buy は1件の税込額を積み、undo はその日の直近の購入を1件だけ取り消します。空なら何もしません。
// 日付の初出順で YYYY-MM-DD をキー、残った税込合計の表示を値にします。取り消しだけの日も0円です。
// 無効な日時が1件でもあれば RangeError、buy の単価が0以上の整数でなければ重複でも RangeError です。
//
// 復習 問14、問18、問19、06章Q01問9、09章Q02問18、09章Q03問16、09章Q04問3

class Stack {
  private items: number[] = [];

  push(n: number): void {
    this.items.push(n);
  }

  pop(): number | undefined {
    return this.items.pop();
  }

  get size(): number {
    return this.items.length;
  }
}
