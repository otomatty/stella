---
sourceRefs: [SRC-mdn-js-array-filter, SRC-typescriptbook-object-oriented-class-fields, SRC-typescriptbook-object-oriented-class-field-initializers, SRC-mdn-js-comparison-20261119, SRC-mdn-js-array-length-20261204, SRC-mdn-js-array-push]
id: 5-1-4
title: 期限切れの記録を除く
takeaway: "期限が現在時刻より後の記録を filter で残し、その件数で空きを判定します。"
introduces: []
requires: [フィールド, this, private]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-4 期限切れの記録を除く

<!-- ノート: 町の図書室で、2 席の閲覧席の空きを調べます。 -->

---

# 受付をする時刻に席の期限が来る

開室から 30 分経ちました。
2 件ある利用記録のうち、1 件の期限がちょうど 30 分です。

<!-- ノート: 30 分の時点で新しい利用者が来ました。窓口の端末は、その時点で利用中の席がいくつかを数える必要があります。 -->

---

# 覚えること

期限が現在時刻より後の記録を filter で残し、その件数で空きを判定します。

<!-- ノート: 期限が現在時刻を超えている記録だけを集め直します。この例では、現在と同じ時刻が期限の記録も終了扱いです。 -->

---

# 30 分時点の記録を絞り込む

```ts
type DeskPass = { seat: string; expiresAt: number };

class DeskPasses {
  private passes: DeskPass[] = [
    { seat: "北", expiresAt: 30 },
    { seat: "南", expiresAt: 45 },
  ];
  private readonly capacity = 2;

  acceptAt(now: number): boolean {
    this.passes = this.passes.filter((pass) => pass.expiresAt > now);
    return this.passes.length < this.capacity; // 受付できるかを返す
  }

  activeCount(): number {
    return this.passes.length;
  }
}
```

<!-- ノート: filter が返した配列をフィールドに入れ直してから、残りの件数を定員 2 件と比べます。このメソッドは受付の可否を返すところまで担当します。 -->

---

# 期限と同じ時刻の記録を除く

```ts
const passes = new DeskPasses();
console.log(passes.acceptAt(29)); // => false
console.log(passes.acceptAt(30)); // => true
console.log(passes.activeCount()); // => 1
```

参考資料は[MDN「Array.prototype.filter()」](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)と[サバイバルTypeScript「フィールド」](https://typescriptbook.jp/reference/object-oriented/class/fields)です。説明とコード例は教材用に作成しています。

<!-- ノート: 29 分では 2 件とも残り、満席です。30 分になると、期限が 45 分の記録だけが残ります。定員 2 件より少ないので受付できます。 -->

---

<!-- _class: summary -->
# まとめ

期限が現在時刻より後の記録を filter で残し、その件数で空きを判定します。

<!-- ノート: 期限が現在時刻より後の記録を filter で残し、その件数で空きを判定します。 -->
