---
sourceRefs: [SRC-typescriptbook-generics-type-variables, SRC-typescriptbook-functions-callback-functions]
id: 8-2-1
title: 型変数を 3 つ使う
takeaway: "入力の型が二つ、結果の型がもう一つあるときは、型変数を T、U、V の三つ書きます。"
introduces: []
requires: [型変数, 型引数]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 8-2-1 型変数を 3 つ使う

<!-- ノート: 町の図書室で、題名の並びと冊数の並びから、貸出札の文を作ります。 -->

---

# 題名と冊数を一つの文に

題名の一覧 `["月の本", "星の本"]` と、冊数の一覧 `[2, 1]` があります。
同じ番号どうしを、`"月の本 x2"` のような一つの文にしたい場面です。

<!-- ノート: 入力の型は string と number の二つで、結果の型は string です。型変数が一つでは足りません。 -->

---

# 覚えること

入力の型が二つ、結果の型がもう一つあるときは、型変数を T、U、V の三つ書きます。

T は題名の型、U は冊数の型、V は結果の型です。

<!-- ノート: 山かっこの中に、T、U、V とカンマで区切って並べます。 -->

---

# 三つの型変数を使う関数

```ts
function combine<T, U, V>(
  titles: readonly T[],
  counts: readonly U[],
  format: (title: T, count: U) => V,
): V[] {
  const result: V[] = [];
  const size = Math.min(titles.length, counts.length);
  for (let i = 0; i < size; i++) {
    const title = titles[i];
    const count = counts[i];
    if (title !== undefined && count !== undefined) result.push(format(title, count));
  }
  return result;
}
```

<!-- ノート: format は T と U を受け取って V を返す関数です。戻り値は V の配列です。 -->

---

# 渡した値から T、U、V が決まる

```ts
const titles = ["月の本", "星の本"];
const counts = [2, 1];
const labels = combine(titles, counts, (title, count) => title + " x" + count);
console.log(labels); // => [ '月の本 x2', '星の本 x1' ]
```

| 型変数 | 入る型 | 決まる理由 |
| --- | --- | --- |
| `T` | `string` | 題名の一覧 |
| `U` | `number` | 冊数の一覧 |
| `V` | `string` | format が返す文 |

参考資料は[サバイバルTypeScript「型変数」](https://typescriptbook.jp/reference/generics/type-variables)、[同「コールバック関数」](https://typescriptbook.jp/reference/functions/callback-functions)です。説明とコード例は教材用に作成しています。

<!-- ノート: 型引数を書かなくても、渡した値から T が string、U が number、V が string に決まります。 -->

---

<!-- _class: summary -->
# まとめ

入力の型が二つ、結果の型がもう一つあるときは、型変数を T、U、V の三つ書きます。

<!-- ノート: 山かっこの中に T、U、V を並べ、入力の型と結果の型をそれぞれ別の型変数にします。 -->
