---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-index-signature, SRC-typescriptbook-values-types-variables-object-object-literal, SRC-mdn-js-comparison-20261119, SRC-typescript-compiler-diagnostics-6-0-2-20261203, SRC-mdn-js-nullish-coalescing-20261203]
id: 8-2-3
title: 空のオブジェクトに書き足す
takeaway: "型を書いた空のオブジェクトには、角かっこのキーに代入して値を書き足せます。"
introduces: []
requires: ["インデックスシグネチャ", "??"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-2-3 空のオブジェクトに書き足す

<!-- ノート: 町の図書室で、題名の頭文字ごとに冊数を数えた索引を作ります。 -->

---

# 索引のキーは一覧を見るまで決まらない

```ts
// 索引に載せる本の題名を用意する
const titles: readonly string[] = ["海の図鑑", "星の地図", "海の生きもの", "森の手紙"];
```

「海」で始まる本は 2 冊、「星」と「森」は 1 冊ずつです。
どの頭文字があるかは、題名を見てから決まります。

<!-- ノート: 題名の最初の一文字を取り出して、同じ頭文字の冊数を数えます。最初から海、星、森というキーを決めておくと、別の題名が来たときに対応できません。 -->

---

# 覚えること

型を書いた空のオブジェクトには、角かっこのキーに代入して値を書き足せます。

<!-- ノート: まず型を書いた空のオブジェクトを用意します。角かっこのキーを代入の左側に書くと、そのキーの値を書き込めます。まだないキーを読むと undefined なので、0 を補ってから 1 を足します。 -->

---

# 頭文字ごとの冊数を書き足す

```ts
// 題名の頭文字ごとに冊数を数える関数
function countByHead(titles: readonly string[]): { [head: string]: number } {
  // キーが頭文字、値が冊数の空のオブジェクトを用意する
  const headCounts: { [head: string]: number } = {};
  // 題名を一つずつ取り出す
  for (const title of titles) {
    // 題名の最初の一文字を取り出す
    const head = title.charAt(0);
    // まだない頭文字は 0 から数え、冊数を 1 増やす
    headCounts[head] = (headCounts[head] ?? 0) + 1;
  }
  // 頭文字ごとの冊数を返す
  return headCounts;
}
// 先ほどの題名の一覧から索引を作って表示する
console.log(countByHead(titles));
// => { 海: 2, 星: 1, 森: 1 }
```

<!-- ノート: 海の図鑑では海が 1、星の地図では星が 1 になります。海の生きものでは、すでにある海の 1 を読んで 2 にします。森の手紙では、新しく森を 1 にします。先ほどの titles を渡す結果は、海が 2、星が 1、森が 1 です。 -->

---

# まだないキーは 0 で補う

```ts
// 頭文字ごとの冊数を入れる空のオブジェクトを用意する
const headCounts: { [head: string]: number } = {};
// 最初に数える頭文字を用意する
const head: string = "海";
// 代わりの値を書かずに足そうとする
headCounts[head] = headCounts[head] + 1;
// エラー: Object is possibly 'undefined'.
```

参考資料は[サバイバルTypeScript: インデックス型](https://typescriptbook.jp/reference/values-types-variables/object/index-signature)です。説明とコード例は教材用に作成しています。

<!-- ノート: 空のオブジェクトには海がまだありません。読み取った値に undefined の可能性があるため、そのまま 1 を足すとエラーになります。二つの疑問符で 0 を補ってから足します。 -->

---

<!-- _class: summary -->
# まとめ

型を書いた空のオブジェクトには、角かっこのキーに代入して値を書き足せます。

<!-- ノート: 型を書いた空のオブジェクトには、角かっこのキーに代入して値を書き足せます。 -->
