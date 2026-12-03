---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations, SRC-mdn-js-array-reverse]
id: 5-2-3
title: 逆順にする
takeaway: "reverse も元の配列を変えるので、コピーしてから逆順にします。"
introduces: ["reverse"]
requires: ["sort","スプレッド構文"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-3 逆順にする

<!-- ノート: 町の図書室で、返却棚の一覧を新しく返ってきた順に表示します。 -->

---

# 最後に返った本から見たい

一覧には、古く返ってきた本から順に題名が入っています。
新しく返ってきた本から見るには、並びを逆にします。
元の返却順も残しておきたい場面です。

<!-- ノート: 海の図鑑、星の地図、森の手紙の順に返ってきました。今度は森の手紙から表示し、元の記録はそのまま使います。 -->

---

# 覚えること

reverse も元の配列を変えるので、コピーしてから逆順にします。

<!-- ノート: reverse は、呼び出した配列の要素の順を逆にします。sort と同じように元の配列も変わるので、先にスプレッド構文でコピーを作ります。 -->

---

# コピーだけを逆順にする

```ts
// 古く返ってきた順に題名を用意する
const titles: readonly string[] = ["海の図鑑", "星の地図", "森の手紙"];
// コピーを作り、新しく返ってきた順にする
const recentFirst = [...titles].reverse();
// 新しい一覧を表示する
console.log(recentFirst);
// => ["森の手紙", "星の地図", "海の図鑑"]
// 元の一覧を表示する
console.log(titles);
// => ["海の図鑑", "星の地図", "森の手紙"]
```

<!-- ノート: 三つの点で作った配列に reverse を呼んでいます。最初と最後が逆になった結果を recentFirst に入れ、元の titles はそのまま残しています。 -->

---

# コピーしない場合を確かめる

次は、最初の並びからやり直す別の例です。

```ts
// 書き換えられる string[] の一覧を用意する
const titles = ["海の図鑑", "星の地図", "森の手紙"];
// 元の配列を直接逆順にする
titles.reverse();
// 元の一覧の並びを表示する
console.log(titles);
// => ["森の手紙", "星の地図", "海の図鑑"]
```

参考資料は[サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)です。説明とコード例は教材用に作成しています。

<!-- ノート: この例の titles は、型注釈がない string[] です。reverse は呼べますが、元の並びも逆になります。返却順を残すには、呼び出す前のコピーが必要です。 -->

---

<!-- _class: summary -->
# まとめ

reverse も元の配列を変えるので、コピーしてから逆順にします。

<!-- ノート: reverse も元の配列を変えるので、コピーしてから逆順にします。 -->
