---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-record, SRC-typescriptbook-values-types-variables-object-spread-syntax-for-object, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-mdn-js-object-initializer-20261203, SRC-typescriptbook-values-types-variables-object-type-annotation-of-objects]
id: 5-1-3
title: 値が配列の Record を更新する
takeaway: "{ ...plan, [genre]: [...plan[genre], title] } と書くと、値が配列の Record の 1 項目だけを、新しい配列に替えた記録を作れます。"
introduces: []
requires: [Record]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 5-1-3 値が配列の Record を更新する

<!-- ノート: 町の図書室の配架予定を、ジャンルごとの題名の配列で持ちます。 -->

---

# 棚に本の題名を足したい

配架予定には、絵本・小説・案内書の棚ごとに、並べる本の題名が入っています。
小説の棚に「月の本」を足した新しい予定を作りたい場面です。元の予定は書き換えません。

<!-- ノート: 1 つの棚だけを更新した、新しい予定を考えます。 -->

---

# 覚えること

`{ ...plan, [genre]: [...plan[genre], title] }` と書くと、値が配列の Record の 1 項目だけを、新しい配列に替えた記録を作れます。

<!-- ノート: ...plan で全部の棚を入れ、[genre] で替える棚を指し、その棚には今の題名に title を足した配列を入れます。 -->

---

# 1 つの棚だけを替えた予定を返す

```ts
type Genre = "picture" | "novel" | "guide";
type Plan = Record<Genre, string[]>;
const plan: Plan = {
  picture: ["うみ"], novel: ["雨の本"], guide: ["地図"],
};
function add(plan: Plan, genre: Genre, title: string): Plan {
  return { ...plan, [genre]: [...plan[genre], title] };
}
const next = add(plan, "novel", "月の本");
console.log(plan.novel, next.novel); // => [ "雨の本" ] [ "雨の本", "月の本" ]
```

<!-- ノート: genre は Genre 型なので、plan[genre] は必ず配列です。 -->

---

# 元の予定と見比べて確かめる

| 読むもの | 値 |
| --- | --- |
| `plan.novel` | `["雨の本"]` |
| `next.novel` | `["雨の本", "月の本"]` |
| `next.picture` | `["うみ"]` |

参考資料は[サバイバルTypeScript「Record<Keys, Type>」](https://typescriptbook.jp/reference/type-reuse/utility-types/record)、[同「オブジェクトのスプレッド構文」](https://typescriptbook.jp/reference/values-types-variables/object/spread-syntax-for-object)、[同「配列のスプレッド構文」](https://typescriptbook.jp/reference/values-types-variables/array/spread-syntax-for-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: 元の plan の novel の棚は変わらず、next の novel の棚だけが新しい配列になります。 -->

---

<!-- _class: summary -->
# まとめ

値が配列の Record の 1 項目だけを替えるには、全部の棚を入れてから、替える棚に新しい配列を入れます。

<!-- ノート: 全部の棚を入れてから、替える棚を上書きします。 -->
