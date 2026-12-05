---
sourceRefs: [SRC-typescriptbook-functions-callback-functions, SRC-typescriptbook-statements-if-else, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-statements-ternary-operator, SRC-mdn-js-array-push, SRC-typescriptbook-statements-for-of, SRC-mdn-js-return-20261119]
id: 7-3-2
title: 1 回の判定で振り分ける
takeaway: "要素ごとに判定を一度だけ呼び、結果が true か false かで追加先の配列を選びます。"
introduces: []
requires: [コールバック関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-3-2 1 回の判定で振り分ける

<!-- ノート: 町の図書室で、貸出の延長申請を受付券ごとに振り分けます。 -->

---

# 延長の窓口で二つの一覧が要る

「小説」「雑誌」「図鑑」の受付券が届きました。延長できる券と、窓口で確認する券を両方残します。

<!-- ノート: 受付の順を両方の一覧で保ちます。この日の規則では、雑誌の券だけ窓口で確認します。 -->

---

# 覚えること

要素ごとに判定を一度だけ呼び、結果が true か false かで追加先の配列を選びます。

<!-- ノート: 同じ券を二度調べる必要はありません。一度呼んだ判定の結果で、二つの配列のうち片方へ入れます。 -->

---

# 延長できる券と確認する券を集める

```ts
function renewal(
  tickets: readonly string[], canRenew: (ticket: string) => boolean,
): [string[], string[]] {
  const renew: string[] = [];
  const check: string[] = [];
  for (const ticket of tickets) {
    const destination = canRenew(ticket) ? renew : check; // 追加先を選ぶ
    destination.push(ticket);
  }
  return [renew, check];
}
const tickets = ["小説", "雑誌", "図鑑"];
const allowed = (ticket: string): boolean => ticket !== "雑誌";
console.log(renewal(tickets, allowed)); // => [["小説","図鑑"],["雑誌"]]
```

<!-- ノート: 条件が true なら renew を、false なら check を選びます。選んだ配列に券を足し、最後に延長できる券の配列を先にして返します。 -->

---

# 券ごとの行き先を追う

`tickets` が `["小説", "雑誌", "図鑑"]`、`allowed` が雑誌以外を延長できると判定する関数の場合です。

| 受付券 | 判定 | 追加先 |
| --- | --- | --- |
| 小説 | true | renew |
| 雑誌 | false | check |
| 図鑑 | true | renew |

`renewal(tickets, allowed)` の結果は `[["小説", "図鑑"], ["雑誌"]]` です。

参考資料は[サバイバルTypeScript: コールバック関数 (callback-functions)](https://typescriptbook.jp/reference/functions/callback-functions)、[サバイバルTypeScript: if-else文 (if-else)](https://typescriptbook.jp/reference/statements/if-else)です。説明とコード例は教材用に作成しています。

<!-- ノート: if と else で同じ二つの行き先を分けることもできます。判定を一つの条件に置くと、どの券もどちらか片方にだけ入ります。 -->

---

<!-- _class: summary -->
# まとめ

要素ごとに判定を一度だけ呼び、結果が true か false かで追加先の配列を選びます。

<!-- ノート: 要素ごとに判定を一度だけ呼び、結果が true か false かで追加先の配列を選びます。 -->
