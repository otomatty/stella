---
sourceRefs: [SRC-typescriptbook-values-types-variables-discriminated-union, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard, SRC-typescriptbook-values-types-variables-literal-types]
id: 4-1-6
title: true と false で見分ける
takeaway: "true と false を判別用の型にすると、if で分けて各形のプロパティを読めます。"
introduces: []
requires: ["判別可能なユニオン型","リテラル型","型の絞り込み"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-6 true と false で見分ける

<!-- ノート: 本の置き場所を調べた結果から、案内文を作ります。見つかったかどうかを、true と false で表します。 -->

---

# 本の場所が見つからないこともある

図書室で本の置き場所を調べます。
見つかったら棚の場所、見つからなければ理由を案内したい場面です。

<!-- ノート: 貸出中の本では、案内できる棚の場所がありません。見つからなかった理由を持つ記録も、棚を案内する記録と一緒に扱います。 -->

---

# 覚えること

true と false を判別用の型にすると、if で分けて各形のプロパティを読めます。

<!-- ノート: found が true の形には棚の場所、false の形には理由を持たせます。型でも true と false を分けておくと、値から形を見分けられます。 -->

---

# found で結果を分ける

```ts
// 見つかったときだけ棚の場所を持つ
type ShelfSearch = { found: true; shelf: string } | { found: false; reason: string };
// 見つかったかどうかで案内を選ぶ
function shelfMessage(result: ShelfSearch): string {
  // true のときだけ棚の場所を読める
  if (result.found) {
    return result.shelf;
  }
  // false のときは見つからなかった理由を読む
  return result.reason;
}
// 見つからなかった結果を表示する
console.log(shelfMessage({ found: false, reason: "返却待ちです" }));
// => "返却待ちです"
```

<!-- ノート: 今回は found が false なので、if の中には入りません。最後の return で reason を読み、返却待ちですと表示します。true なら if の中で棚の場所を返し、そこで関数が終わります。 -->

---

# true の形には shelf がある

```ts
// 見つかったときだけ棚の場所を持つ
type ShelfSearch = { found: true; shelf: string } | { found: false; reason: string };
// 見つかった形の中で、失敗の理由を読もうとする
function wrongShelfMessage(result: ShelfSearch): string {
  // true の形に reason は無い
  if (result.found) {
    return result.reason;
    // エラー: Property 'reason' does not exist on type '{ found: true; shelf: string; }'.
  }
  return result.reason;
}
```

参考資料は[サバイバルTypeScript: 判別可能なユニオン型](https://typescriptbook.jp/reference/values-types-variables/discriminated-union)、[サバイバルTypeScript: 制御フロー分析と型ガードによる型の絞り込み](https://typescriptbook.jp/reference/statements/control-flow-analysis-and-type-guard)です。説明とコード例は教材用に作成しています。

<!-- ノート: if の中では found が true なので、reason のない形に絞られています。ここで読む値を shelf に直せば、見つかった棚を案内できます。 -->

---

<!-- _class: summary -->
# まとめ

true と false を判別用の型にすると、if で分けて各形のプロパティを読めます。

<!-- ノート: true と false を判別用の型にすると、if で分けて各形のプロパティを読めます。 -->
