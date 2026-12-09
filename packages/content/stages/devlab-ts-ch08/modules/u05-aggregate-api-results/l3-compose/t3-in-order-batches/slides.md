---
id: 5-3-3
title: 順番に試す・区切って順番に動かす
takeaway: "順番に試すなら成功で止め、まとめて試すなら一区切りがそろってから次に進みます。"
introduces: []
requires: [async, await, Promise, new Promise, setTimeout, resolve, Promise.all, catch]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-return-20261209, SRC-mdn-js-array-slice-20261203, SRC-mdn-js-continue-20261204, SRC-mdn-js-await-20261209, SRC-mdn-js-promise-all-20261209, SRC-typescriptbook-asynchronous-await, SRC-mdn-js-date, SRC-mdn-api-window-set-timeout-20261209, SRC-mdn-js-throw-20261201, SRC-mdn-js-for-20261204, SRC-typescriptbook-asynchronous-async]
---

<!-- _class: lead -->
# 5-3-3 順番に試す・区切って順番に動かす

<!-- ノート: 会員番号の候補を前から順に試し、最初に取り寄せできた会員の名前を使いたい。会員番号の一覧が多いので、3 人ずつ区切って取り寄せ、一度に問い合わせる数を抑えたい。 -->

---

# やりたいこと

会員番号の候補を前から順に試し、最初に取り寄せできた会員の名前を使いたい。会員番号の一覧が多いので、3 人ずつ区切って取り寄せ、一度に問い合わせる数を抑えたい。

候補を前から順に試して取れたところで止める書き方と、決まった数ずつ同時に、区切りどうしは順番に動かす書き方は、どう書けばよいでしょうか。

<!-- ノート: 候補を前から順に試して取れたところで止める書き方と、決まった数ずつ同時に、区切りどうしは順番に動かす書き方は、どう書けばよいでしょうか。 -->

---

# 覚えること

順番に試すなら成功で止め、まとめて試すなら一区切りがそろってから次に進みます。

**会員の取得**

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
```

<!-- ノート: 会員九は取れない例にします。 -->

---

# 前から試して最初の成功で止める

```ts
async function findMemberName(ids: readonly number[]) {
  for (const id of ids) {
    try {
      return (await fetchMember(id)).name;
    } catch {
      continue;
    }
  }
  return null;
}
console.log(await findMemberName([9, 1, 3])); // 月の花子
```

<!-- ノート: 最初に取れたところで返すと、後ろの候補には進みません。 -->

---

# 一区切りを待ってから次に進む

```ts
async function namesInGroups(ids: readonly number[], size: number) {
  if (size < 1) throw new Error("区切りは1人以上です");
  const names: string[] = [];
  for (let i = 0; i < ids.length; i += size) {
    const group = ids.slice(i, i + size);
    const members = await Promise.all(group.map((id) => fetchMember(id)));
    for (const person of members) names.push(person.name);
  }
  return names;
}
const started = Date.now();
console.log(await namesInGroups([1, 3, 2, 4, 5], 3));
// ["月の花子", "会員3", "会員2", "会員4", "会員5"]
console.log((Date.now() - started) / 1000); // 約 0.6 秒
```

総合問題では、4-2・4-3 の `timeout`・`tryAsync`・`withRetry` の書き方を同じファイルに写して使えます。

<!-- ノート: 三人分を待ったあと、残り二人を取り寄せます。 -->

---

<!-- _class: summary -->
# まとめ

順番に試すなら成功で止め、まとめて試すなら一区切りがそろってから次に進みます。

<!-- ノート: 順番に試すなら成功で止め、まとめて試すなら一区切りがそろってから次に進みます。 -->
