---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-mdn-js-array-sort-20261203, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array]
id: 5-2-1
title: コピーしてから並べ替える
takeaway: "sort は元の配列を並べ替えるので、コピーしてから呼びます。"
introduces: ["sort"]
requires: ["スプレッド構文","読み取り専用の配列"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-1 コピーしてから並べ替える

<!-- ノート: 町の図書室で、返却棚の題名を並べ替えて表示します。 -->

---

# 返却順と題名順の両方を使いたい

本は返却された順に一覧へ入っています。
題名を文字コード順に並べた一覧も必要になりました。
返却された順を残したまま、別の順に並べられるでしょうか。

<!-- ノート: 返却棚には星の地図、海の図鑑、森の手紙の順に本が並んでいます。題名で探すための一覧を作っても、返却順はあとで使います。 -->

---

# 覚えること

sort は元の配列を並べ替えるので、コピーしてから呼びます。

<!-- ノート: sort は配列を並べ替え、その配列を返す操作です。呼び出した配列そのものの順番も変わります。何も渡さない sort は文字コード順に比べるので、漢字の読みの順とは限りません。 -->

---

# 元の配列を変える場合と比べる

```ts
// 書き換えられる string[] の一覧を用意する
const titles = ["星の地図", "海の図鑑", "森の手紙"];
// 元の一覧を並べ替えて表示する
console.log(titles.sort());
// => ["星の地図", "森の手紙", "海の図鑑"]
```

次は、最初の並びからやり直す別の例です。

```ts
// 返却順の一覧を用意する
const titles: readonly string[] = ["星の地図", "海の図鑑", "森の手紙"];
// コピーを作ってから並べ替え、その結果を表示する
console.log([...titles].sort());
// => ["星の地図", "森の手紙", "海の図鑑"]
// 元の返却順を表示する
console.log(titles);
// => ["星の地図", "海の図鑑", "森の手紙"]
```

<!-- ノート: 最初の例は型注釈がなく、titles の型は string[] です。sort は元の titles 自体を並べ替えます。次の例では角かっこの中でコピーを作ってから sort を呼ぶので、元の返却順が残ります。 -->

---

# 読み取り専用の引数で確かめる

```ts
// 読み取り専用の一覧を受け取る関数
function sortedTitles(titles: readonly string[]): string[] {
  // 元の配列を直接並べ替えようとして、型のエラーを確かめる
  titles.sort();
  // エラー: Property 'sort' does not exist on type 'readonly string[]'.
  // コピーした配列なら並べ替えて返せる
  return [...titles].sort();
}
```

エラーになる `titles.sort();` の行を除けば、この関数を書けます。

参考資料は[サバイバルTypeScript: 配列の破壊的操作](https://typescriptbook.jp/reference/values-types-variables/array/array-operations)です。説明とコード例は教材用に作成しています。

<!-- ノート: readonly string[] では、配列を書き換える sort を呼べません。return の行では、新しく作った string[] に対して呼んでいます。型のエラーが出る行は実行する例から除きます。 -->

---

<!-- _class: summary -->
# まとめ

sort は元の配列を並べ替えるので、コピーしてから呼びます。

<!-- ノート: sort は元の配列を並べ替えるので、コピーしてから呼びます。 -->
