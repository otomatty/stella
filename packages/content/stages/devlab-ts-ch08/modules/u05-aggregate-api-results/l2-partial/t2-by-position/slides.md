---
id: 5-2-2
title: 同じ位置どうしで失敗を追い、組み合わせる
takeaway: "失敗の位置を残したまま、元の番号や別の取得結果と同じ位置どうしで対応づけます。"
introduces: []
requires: [async, await, Promise, new Promise, setTimeout, resolve, Promise.all, Promise.allSettled, allSettled の status]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-promise-all-settled-20261209, SRC-mdn-js-array-entries-20261204, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-mdn-js-continue-20261204, SRC-mdn-js-array-length-20261204]
---

<!-- _class: lead -->
# 5-2-2 同じ位置どうしで失敗を追い、組み合わせる

<!-- ノート: 取り寄せできなかった会員番号の一覧を、記録に残したい。会員の名前と貸出の件数を 1 行ずつ並べた表を作り、取り寄せできなかった会員は除きたい。 -->

---

# やりたいこと

取り寄せできなかった会員番号の一覧を、記録に残したい。会員の名前と貸出の件数を 1 行ずつ並べた表を作り、取り寄せできなかった会員は除きたい。

失敗したものが元の一覧のどれだったかを知り、2 つの結果の配列を同じ位置どうしで組み合わせるには、どう書けばよいでしょうか。

<!-- ノート: 失敗したものが元の一覧のどれだったかを知り、2 つの結果の配列を同じ位置どうしで組み合わせるには、どう書けばよいでしょうか。 -->

---

# 覚えること

失敗の位置を残したまま、元の番号や別の取得結果と同じ位置どうしで対応づけます。

**例で使う取得の関数**

```ts
function pause(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

type Member = { id: number; name: string };

async function fetchMember(id: number): Promise<Member> {
  await pause(id === 1 || id === 4 ? 300 : 100);
  if (id === 9 || id === 8) throw new Error("会員を取得できません");
  return { id, name: id === 1 ? "月の花子" : `会員${id}` };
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
```

<!-- ノート: 会員と貸出で、失敗する番号を変えています。 -->

---

# 失敗した位置から元の番号を読む

```ts
const ids = [1, 9, 8];
const outcomes = await Promise.allSettled(ids.map((id) => fetchMember(id)));
const missing: number[] = [];
for (const [index, item] of outcomes.entries()) {
  const id = ids[index];
  if (id !== undefined && item.status === "rejected") missing.push(id);
}
console.log(missing); // [9, 8]
```

課題では `noUncheckedIndexedAccess` が有効です。添字で読んだ値を使う前に `undefined` か確かめます。

<!-- ノート: 失敗した位置に戻って、元の会員番号を読みます。 -->

---

# 位置をそろえて一行ずつ作る

```ts
const requested = [1, 2, 9];
const [members, loans] = await Promise.all([
  Promise.allSettled(requested.map((id) => fetchMember(id))),
  Promise.allSettled(requested.map((id) => fetchLoans(id))),
]);
const rows: { name: string; loanCount: number }[] = [];
for (const [index, person] of members.entries()) {
  const list = loans[index];
  if (person.status !== "fulfilled" || list?.status !== "fulfilled") continue;
  rows.push({ name: person.value.name, loanCount: list.value.length });
}
console.log(rows); // [{ name: "月の花子", loanCount: 3 }]
```

問12は投稿を取得できなかった人を数えません。問14は投稿だけが失敗した場合に、件数を `null` にして行を残します。問14の解答例は `flatMap` を使いますが、`for` 文で解けます。

<!-- ノート: 同じ位置の会員と貸出が取れたら、一行にします。 -->

---

<!-- _class: summary -->
# まとめ

失敗の位置を残したまま、元の番号や別の取得結果と同じ位置どうしで対応づけます。

<!-- ノート: 失敗の位置を残したまま、元の番号や別の取得結果と同じ位置どうしで対応づけます。 -->
