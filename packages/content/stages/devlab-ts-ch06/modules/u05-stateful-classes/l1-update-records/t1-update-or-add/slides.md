---
sourceRefs: [SRC-typescriptbook-object-oriented-class-field-initializers, SRC-mdn-js-array-find-20261205, SRC-mdn-js-array-push, SRC-mdn-js-comparison-20261119, SRC-mdn-js-array-length-20261204]
id: 5-1-1
title: 記録を更新するか追加する
takeaway: "同じ棚の記録があれば冊数を足し、無ければ棚の記録を追加します。"
introduces: []
requires: [フィールド, this, private]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-1 記録を更新するか追加する

<!-- ノート: 町の図書室で、返却された本を棚ごとに数えます。 -->

---

# 同じ棚の本が分けて返ってくる

棚 A3 の本が先に 2 冊、あとで 3 冊返ってきます。
返却表では棚ごとの合計を 1 行で確認したいところです。

<!-- ノート: 返却を受け付けるたびに、棚の番号と冊数が届きます。A3 の行は、二度目の受付でどう変わるでしょうか。 -->

---

# 覚えること

同じ棚の記録があれば冊数を足し、無ければ棚の記録を追加します。

<!-- ノート: find で棚番号を探します。見つけた行があれば冊数を加えて処理を終えます。棚の行がまだ無い場合は、配列の末尾に作ります。 -->

---

# 棚番号で探して冊数を足す

```ts
type ReturnRow = { shelf: string; books: number };

class ReturnBatch {
  private readonly rows: ReturnRow[] = [];

  record(shelf: string, books: number): number {
    const row = this.rows.find((entry) => entry.shelf === shelf);
    if (row !== undefined) {
      row.books += books; // 同じ棚の行を更新する
      return row.books;
    }
    this.rows.push({ shelf, books }); // 棚の行を新しく足す
    return books;
  }

  shelfCount(): number {
    return this.rows.length;
  }
}
```

<!-- ノート: 見つかった場合は return で処理が終わります。見つからなかった場合は push で新しい行を足します。 -->

---

# 棚 A3 の返却を 2 回記録する

```ts
const batch = new ReturnBatch();
console.log(batch.record("A3", 2)); // => 2
console.log(batch.record("A3", 3)); // => 5
console.log(batch.shelfCount()); // => 1
```

参考資料は[サバイバルTypeScript「フィールドの初期化子」](https://typescriptbook.jp/reference/object-oriented/class/field-initializers)と[MDN「Array.prototype.find()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find)です。説明とコード例は教材用に作成しています。

<!-- ノート: 1 回目は空の配列を探して A3 の行を足します。2 回目はその行に 3 を足します。5 冊になっても、記録の件数は 1 件です。 -->

---

<!-- _class: summary -->
# まとめ

同じ棚の記録があれば冊数を足し、無ければ棚の記録を追加します。

<!-- ノート: 同じ棚の記録があれば冊数を足し、無ければ棚の記録を追加します。 -->
