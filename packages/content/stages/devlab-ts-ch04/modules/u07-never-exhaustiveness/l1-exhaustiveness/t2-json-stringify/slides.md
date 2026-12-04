---
sourceRefs: [SRC-mdn-js-json-stringify-20261204, SRC-mdn-js-json-parse-20261204]
id: 7-1-2
title: 記録に添える値を JSON 文字列にする
takeaway: "文字列の棚コードを JSON.stringify に渡すと、引用符を含む JSON 文字列になります。"
introduces: [JSON.stringify]
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-1-2 記録に添える値を JSON 文字列にする

<!-- ノート: 図書室の読取り記録に、元の棚コードを添えます。 -->

---

# 棚コードの区切りを見えるようにする

読取りに失敗したら、記録に棚コードを残します。記録を見た人が、コードの始まりと終わりを見分けられるようにします。

<!-- ノート: 棚コードをそのまま表示した場合と、記録向けに変換した場合を比べます。 -->

---

# 覚えること

文字列の棚コードを JSON.stringify に渡すと、引用符を含む JSON 文字列になります。

<!-- ノート: JSON.stringify は JavaScript の値を JSON の書き方で文字列にします。棚コードのような文字列を渡すと、両端のダブルクォートも結果に含まれます。 -->

---

# 棚コードをそのまま表示した結果と比べる

```ts
const shelfCode = "H6";
const loggedCode = JSON.stringify(shelfCode); // JSON の形に変換
console.log(shelfCode); // => H6
console.log(loggedCode); // => "H6"
```

参考資料は[MDN の「JSON.stringify()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify)です。説明とコード例は教材用に作成しています。

<!-- ノート: 一つ目は H6 の二文字を表示します。二つ目では、変換した文字列に引用符も入っているので、引用符付きの H6 を表示します。 -->

---

<!-- _class: summary -->
# まとめ

文字列の棚コードを JSON.stringify に渡すと、引用符を含む JSON 文字列になります。

<!-- ノート: 文字列の棚コードを JSON.stringify に渡すと、引用符を含む JSON 文字列になります。 -->
