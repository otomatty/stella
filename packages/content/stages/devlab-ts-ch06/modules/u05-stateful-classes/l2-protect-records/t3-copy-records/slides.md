---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-mdn-js-array-map-20261203, SRC-typescriptbook-object-oriented-class-field-initializers, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array]
id: 5-2-3
title: 配列の中の記録もコピーする
takeaway: "記録の一覧を返すときは、map で配列の中のオブジェクトも一つずつコピーします。"
introduces: []
requires: [フィールド, this, private]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-3 配列の中の記録もコピーする

<!-- ノート: 町の図書室で、棚の点検記録から掲示用の一覧を作ります。 -->

---

# 掲示用の一覧だけ通路番号を変えたい

点検記録には通路番号 3 が入っています。
掲示を作る人は、受け取った一覧でその番号を 9 に変えます。

<!-- ノート: 新しい掲示の下書きを作っても、点検時に記録した通路番号は残したいところです。どこまでコピーする必要があるでしょうか。 -->

---

# 覚えること

記録の一覧を返すときは、map で配列の中のオブジェクトも一つずつコピーします。

<!-- ノート: map が新しい配列を作ります。各行にオブジェクトのスプレッド構文を使うと、配列の中に入れる行も新しく作れます。 -->

---

# 掲示用の行を変えてから取り直す

```ts
type AuditRow = { shelf: string; aisle: number };

class ShelfAudit {
  private readonly auditRows: AuditRow[] = [{ shelf: "B2", aisle: 3 }];

  list(): AuditRow[] {
    return this.auditRows.map((row) => ({ ...row })); // 行ごとにコピーする
  }
}

const audit = new ShelfAudit();
const noticeRows = audit.list();
for (const row of noticeRows) {
  row.aisle = 9; // 掲示用の行だけを書き換える
}
console.log(noticeRows[0]?.aisle); // => 9
console.log(audit.list()[0]?.aisle); // => 3
```

<!-- ノート: 外で番号を 9 に変えてから一覧を取り直すと、クラスの中の番号は 3 のままです。 -->

---

# 配列と行のどこが新しくなるかを読む

| 返し方 | 配列 | 配列の中の行 |
| --- | --- | --- |
| `[...this.auditRows]` | 新しく作る | 元の行を共有する |
| `this.auditRows.map((row) => ({ ...row }))` | 新しく作る | 新しく作る |

この例の行が持つのは文字列と数値です。
行の中にもオブジェクトがあれば、そのオブジェクトは行のコピー後も共有されます。

参考資料は[サバイバルTypeScript「オブジェクトのスプレッド構文」](https://typescriptbook.jp/reference/values-types-variables/object/spread-syntax-for-object)と[MDN「Array.prototype.map()」](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/map)です。説明とコード例は教材用に作成しています。

<!-- ノート: 配列だけをコピーすると、外で行の通路番号を変えたときに中の番号も変わります。行もコピーすれば、この例の通路番号は独立します。 -->

---

<!-- _class: summary -->
# まとめ

記録の一覧を返すときは、map で配列の中のオブジェクトも一つずつコピーします。

<!-- ノート: 記録の一覧を返すときは、map で配列の中のオブジェクトも一つずつコピーします。 -->
