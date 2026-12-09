---
id: 3-2-3
title: 日付の文字から現地の日時を作る
takeaway: "日付の文字は形を確かめ、部品を数にして現地の日時を作ります。"
introduces: [UTC]
requires: [Date, ローカル時刻, 月番号]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-date, SRC-typescriptbook-builtin-api-regexp, SRC-mdn-js-date-constructor-20261209, SRC-mdn-js-throw-20261201]
---

<!-- _class: lead -->
# 3-2-3 日付の文字から現地の日時を作る

<!-- ノート: 入力された日付の文字を、現地のその日の予約に使いたい。 -->

---

# やりたいこと

入力された日付の文字を、現地のその日の予約に使いたい。

<!-- ノート: 日付の形を確かめて、入力した日の始まりにするにはどう書けばよいでしょうか。 -->

---

# 覚えること

日付の文字は形を確かめ、部品を数にして現地の日時を作ります。

<!-- ノート: 日付の文字は形を確かめ、部品を数にして現地の日時を作ります。 -->

---

# 日付だけの文字は UTC として読まれる

```ts
const picked = new Date("2026-04-01");
console.log(picked.getMonth() + 1, picked.getDate(), picked.getHours());
// TZ=UTC: 4 1 0
// TZ=America/Los_Angeles: 3 31 17
```

`new Date("2026-04-01")` を現地の getter で読むと、収録条件が UTC なら 4 月 1 日 0 時、ロサンゼルスなら 3 月 31 日 17 時です。

<!-- ノート: 同じ文字でも、地域の設定によって読める日が変わります。 -->

---

# 形を確かめて現地の日時を作る

```ts
function parseLocal(text: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (match === null) throw new Error(`形が違います: ${text}`);
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}
console.log(parseLocal("2026-05-12").getHours()); // 0
parseLocal("2026/05/12"); // Error: 形が違います: 2026/05/12
```

<!-- ノート: 形が違えば Error を投げ、合えば数を渡して作ります。 -->

---

<!-- _class: summary -->
# まとめ

日付の文字は形を確かめ、部品を数にして現地の日時を作ります。

<!-- ノート: 日付の文字は形を確かめ、部品を数にして現地の日時を作ります。 -->
