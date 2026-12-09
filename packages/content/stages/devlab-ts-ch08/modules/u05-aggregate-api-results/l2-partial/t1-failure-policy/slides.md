---
id: 5-2-1
title: 失敗したときの扱いを選ぶ
takeaway: "全部そろって使うなら失敗時に null を返し、一部でも使えるなら成功の値を残します。"
introduces: []
requires: [async, await, Promise, new Promise, setTimeout, resolve, Promise.all, Promise.allSettled, allSettled の status, catch]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-promise-all-20261209, SRC-mdn-js-promise-all-settled-20261209, SRC-mdn-js-await-20261209, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-array-push]
---

<!-- _class: lead -->
# 5-2-1 失敗したときの扱いを選ぶ

<!-- ノート: 会員の情報か貸出の一覧のどちらかが取れなかったときは、その会員の画面を出さずに「無し」として扱いたい。会員番号の一覧のうち、取り寄せできた会員だけを並べ、できなかった人は飛ばしたい。 -->

---

# やりたいこと

会員の情報か貸出の一覧のどちらかが取れなかったときは、その会員の画面を出さずに「無し」として扱いたい。会員番号の一覧のうち、取り寄せできた会員だけを並べ、できなかった人は飛ばしたい。

失敗が混ざったとき、全体を「無し」にするか、取れた分だけを使うかを、どう書き分ければよいでしょうか。

<!-- ノート: 失敗が混ざったとき、全体を「無し」にするか、取れた分だけを使うかを、どう書き分ければよいでしょうか。 -->

---

# 覚えること

全部そろって使うなら失敗時に null を返し、一部でも使えるなら成功の値を残します。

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

<!-- ノート: 会員二の貸出と会員九の取得が失敗する例にします。 -->

---

# 全部そろわなければ無し

```ts
async function shelfOrEmpty(id: number) {
  try {
    const [member, loans] = await Promise.all([
      fetchMember(id), fetchLoans(id),
    ]);
    return { member, loans };
  } catch {
    return null;
  }
}
console.log(await shelfOrEmpty(2)); // null
```

<!-- ノート: 両方が必要な画面は、貸出が取れなければ無しにします。 -->

---

# 一部でも使えるなら成功した値を残す

```ts
const ids = [1, 9, 3];
const outcomes = await Promise.allSettled(ids.map((id) => fetchMember(id)));
const available: Member[] = [];
for (const item of outcomes) {
  if (item.status === "fulfilled") available.push(item.value);
}
console.log(available.map((person) => person.name)); // ["月の花子", "会員3"]
```

問6・問17の解答例は `flatMap` を使います。成功だけを `for` 文で選んで `push` する形でも解けます。

<!-- ノート: 一部でも使える一覧は、成功の値だけを残します。 -->

---

<!-- _class: summary -->
# まとめ

全部そろって使うなら失敗時に null を返し、一部でも使えるなら成功の値を残します。

<!-- ノート: 全部そろって使うなら失敗時に null を返し、一部でも使えるなら成功の値を残します。 -->
