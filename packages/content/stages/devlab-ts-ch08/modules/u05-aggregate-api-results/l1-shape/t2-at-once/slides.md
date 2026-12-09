---
id: 5-1-2
title: 複数の取得を同時に待って 1 つにまとめる
takeaway: "同時に始めた取得を Promise.all で待ち、そろった値を必要な形にまとめます。"
introduces: []
requires: [async, await, Promise, new Promise, setTimeout, resolve, Promise.all, catch]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-typescriptbook-asynchronous-promise, SRC-typescriptbook-asynchronous-await, SRC-mdn-js-destructuring-20261204, SRC-mdn-js-return-20261209, SRC-mdn-js-date, SRC-mdn-js-array-length-20261204, SRC-mdn-api-window-set-timeout-20261209, SRC-mdn-js-array-map-20261203, SRC-mdn-js-promise-all-20261209, SRC-mdn-js-await-20261209, SRC-mdn-js-for-of-20261209]
---

<!-- _class: lead -->
# 5-1-2 複数の取得を同時に待って 1 つにまとめる

<!-- ノート: 会員の情報と貸出の一覧を同時に取り寄せ、1 つの画面用の情報にまとめたい。会員番号の一覧から、全員の情報を同時に取り寄せたい。 -->

---

# やりたいこと

会員の情報と貸出の一覧を同時に取り寄せ、1 つの画面用の情報にまとめたい。会員番号の一覧から、全員の情報を同時に取り寄せたい。

複数の取得を同時に待って、1 つの値にまとめるには、どう書けばよいでしょうか。

<!-- ノート: 複数の取得を同時に待って、1 つの値にまとめるには、どう書けばよいでしょうか。 -->

---

# 覚えること

同時に始めた取得を Promise.all で待ち、そろった値を必要な形にまとめます。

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

<!-- ノート: 今回は図書室の取得に三百ミリ秒の待ちを入れます。 -->

---

# 二つを同時に待ち、一つの表示にする

```ts
async function memberShelf(id: number) {
  const [member, loans] = await Promise.all([
    fetchMember(id), fetchLoans(id),
  ]);
  return { member, loans };
}

const started = Date.now();
const shelf = await memberShelf(1);
console.log(`${shelf.member.name}（貸出 ${shelf.loans.length}件）`);
// 月の花子（貸出 3件）
console.log(Date.now() - started); // 約 0.3 秒
```

<!-- ノート: 二つがそろったら、名前と件数で表示を作ります。 -->

---

# 番号の一覧からまとめて取り寄せる

```ts
const ids = [1, 3];
const members = await Promise.all(ids.map((id) => fetchMember(id)));
console.log(members.map((person) => person.name)); // ["月の花子", "会員3"]

const lists = await Promise.all(ids.map((id) => fetchLoans(id)));
let total = 0;
for (const list of lists) {
  total += list.length;
}
console.log(total); // 4

try {
  await Promise.all([1, 9].map((id) => fetchMember(id)));
} catch {
  console.log("全体が失敗");
}
```

問5の解答例は `reduce` を使います。この例と同じように `for` 文で足しても解けます。

<!-- ノート: 番号の順に結果を受け取り、件数は一件ずつ足します。 -->

---

<!-- _class: summary -->
# まとめ

同時に始めた取得を Promise.all で待ち、そろった値を必要な形にまとめます。

<!-- ノート: 同時に始めた取得を Promise.all で待ち、そろった値を必要な形にまとめます。 -->
