---
sourceRefs: [SRC-typescriptbook-statements-for-of, SRC-oida-typescript-array-includes, SRC-mdn-js-array-push, SRC-mdn-js-string-repeat-20261130, SRC-mdn-js-array-includes-20261204, SRC-mdn-js-logical-not-20261119, SRC-typescriptbook-statements-if-else, SRC-mdn-js-return-20261119]
id: 3-2-4
title: 先に記録した値を見分ける
takeaway: "結果の配列に会員番号があるかを調べ、初めて見る番号だけを末尾に追加します。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-2-4 先に記録した値を見分ける

<!-- ノート: 町の図書室で、貸出記録から利用した会員の一覧を作ります。 -->

---

# 一人の会員が何冊も借りる

本を貸し出すたびに会員番号が記録されます。
その日に利用した会員の一覧には、一人につき 1 回だけ番号を書きます。

<!-- ノート: 同じ会員の貸出記録が離れた場所にあっても、一人として集めます。 -->

---

# 覚えること

結果の配列に会員番号があるかを調べ、初めて見る番号だけを末尾に追加します。

<!-- ノート: 配列の includes は、指定した値がすでに入っていると true を返します。結果の配列を調べます。 -->

---

# 一覧に無い番号だけ書き足す

```ts
function visitingMembers(loans: readonly number[]): number[] {
  const members: number[] = [];
  for (const member of loans) {
    // 先に記録した番号は追加しない
    if (!members.includes(member)) {
      members.push(member);
    }
  }
  return members;
}
const loans = [12, 8, 12, 6];
console.log(visitingMembers(loans)); // => [12, 8, 6]
```

<!-- ノート: 最初の 12 と 8 はその順に追加します。2 回目の 12 では includes が true になるため、if の中へ入りません。 -->

---

# 初めて現れた順が残る

貸出記録 `[12, 8, 12, 6]` を先頭から読み、最後に 6 を追加します。
結果は `[12, 8, 6]` です。

参考資料は[サバイバルTypeScript: for文と for-of文 (for-of)](https://typescriptbook.jp/reference/statements/for-of)、[TypeScript: Array.includes on narrow types](https://oida.dev/typescript-array-includes/)、[Array.prototype.push()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/push)、[String.prototype.repeat()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/String/repeat)です。説明とコード例は教材用に作成しています。

<!-- ノート: 最初の貸出の順で一覧ができました。文字列の復習では、repeat に回数を渡すと同じ文字列をその回数だけ連ねられます。文字列を作って配列に足す場合も、ループの各回で追加する値を決めます。 -->

---

<!-- _class: summary -->
# まとめ

結果の配列に会員番号があるかを調べ、初めて見る番号だけを末尾に追加します。

<!-- ノート: すでに追加した番号は、作りかけの結果の配列で確かめられます。 -->
