---
id: 5-3-1
title: 1 段目の結果を使って 2 段目を同時に取得する
takeaway: "先の取得で番号が分かったら、その番号から次の取得をいっせいに始めます。"
introduces: []
requires: [async, await, Promise, new Promise, setTimeout, resolve, Promise.all]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-asynchronous-await, SRC-mdn-js-promise-all-20261209, SRC-mdn-js-array-map-20261203, SRC-mdn-api-window-set-timeout-20261209, SRC-mdn-js-date, SRC-mdn-js-array-length-20261204, SRC-mdn-js-for-of-20261209, SRC-mdn-js-array-push]
---

<!-- _class: lead -->
# 5-3-1 1 段目の結果を使って 2 段目を同時に取得する

<!-- ノート: 会員の貸出の一覧を取り寄せ、それぞれの本に付いた書き込みを、全部同時に取り寄せたい。 -->

---

# やりたいこと

会員の貸出の一覧を取り寄せ、それぞれの本に付いた書き込みを、全部同時に取り寄せたい。

1 つ目の結果を使って、2 つ目の取得を同時に始めるには、どう書けばよいでしょうか。

<!-- ノート: 1 つ目の結果を使って、2 つ目の取得を同時に始めるには、どう書けばよいでしょうか。 -->

---

# 覚えること

先の取得で番号が分かったら、その番号から次の取得をいっせいに始めます。

**貸出と書き込みの取得**

```ts
function pause(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

type Loan = { id: number; title: string };

async function fetchLoans(memberId: number): Promise<Loan[]> {
  await pause(300);
  if (memberId === 2 || memberId === 8) throw new Error("貸出を取得できません");
  if (memberId !== 1) return [{ id: 21, title: "風の地図" }];
  return [
    { id: 11, title: "川の図鑑" },
    { id: 15, title: "月の地図" },
    { id: 12, title: "森の手帳" },
  ];
}

async function fetchRemarks(loanId: number): Promise<{ text: string }[]> {
  await pause(300);
  if (loanId === 11) return [{ text: "地図あり" }, { text: "写真あり" }];
  if (loanId === 15) return [{ text: "別冊あり" }];
  return [];
}
```

<!-- ノート: 貸出ごとに書き込みの件数を変えています。 -->

---

# 番号が届いてから次の取得を始める

```ts
const started = Date.now();
const loans = await fetchLoans(1);
const notes = await Promise.all(
  loans.map((loan) => fetchRemarks(loan.id)),
);
console.log(Date.now() - started); // 約 0.6 秒
```

<!-- ノート: 貸出番号が分かったところで、書き込みを取り寄せます。 -->

---

# 書き込みの合計と本文の一覧を作る

```ts
let total = 0;
const texts: string[] = [];
for (const group of notes) {
  total += group.length;
  for (const note of group) {
    texts.push(note.text);
  }
}
console.log(total); // 3
console.log(texts); // ["地図あり", "写真あり", "別冊あり"]
```

問10の解答例は `flat`、問18は `reduce` を使います。上のように `for` 文でまとめても解けます。

<!-- ノート: 件数は一覧ごとに足し、本文は一件ずつ並べます。 -->

---

<!-- _class: summary -->
# まとめ

先の取得で番号が分かったら、その番号から次の取得をいっせいに始めます。

<!-- ノート: 先の取得で番号が分かったら、その番号から次の取得をいっせいに始めます。 -->
