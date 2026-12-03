---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-typescriptbook-values-types-variables-array-readonly-array, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess, SRC-typescriptbook-array-tuple-quick-reference-20261203, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-typescript-compiler-array-literals-6-0-2-20261203]
id: 5-2-4
title: コピーの要素を入れ替える
takeaway: "コピーした配列なら、角かっこの番号に代入して要素を書き換えられます。"
introduces: []
requires: ["読み取り専用の配列","要素"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-4 コピーの要素を入れ替える

<!-- ノート: 町の図書室で、返却棚の先頭の二冊を入れ替えた一覧を作ります。 -->

---

# 元の一覧を残して二冊を入れ替えたい

先頭の「海の図鑑」と二冊目の「星の地図」を入れ替えます。
読み取り専用の一覧には、直接書き込めません。

```ts
// 読み取り専用の一覧を用意する
const titles: readonly string[] = ["海の図鑑", "星の地図"];
// 先頭を書き換えようとして、型のエラーを確かめる
titles[0] = "星の地図";
// エラー: Index signature in type 'readonly string[]' only permits reading.
```

<!-- ノート: readonly string[] の角かっこは、値を取り出すために使います。先頭を書き換えようとすると、読み取りだけが許されているという型のエラーになります。 -->

---

# 覚えること

コピーした配列なら、角かっこの番号に代入して要素を書き換えられます。

```ts
// 読み取り専用の titles から、書き換えられるコピーを作る
const copied = [...titles];
// コピーの先頭には文字列を代入できる
copied[0] = "星の地図";
```

<!-- ノート: const copied = [...titles] と作ったコピーの型は string[] です。copied[0] = 星の地図のように、番号を指定して文字列を代入できます。二冊を入れ替えるときは、書き込む前に両方の値を取り出しておきます。 -->

---

# 先に二冊があるか確かめる

関数の前半です。続きは次のスライドに書きます。

```ts
// 先頭の二冊を入れ替えた新しい一覧を返す関数
function swapFirstTwo(titles: readonly string[]): string[] {
  // 先頭の題名を取り出す
  const first = titles[0];
  // 二冊目の題名を取り出す
  const second = titles[1];
  // どちらかがなければ、入れ替えずに返す
  if (first === undefined || second === undefined) {
    // 元と同じ並びのコピーを返す
    return [...titles];
  }
```

<!-- ノート: 取り出した first と second の型は string または undefined です。どちらかが undefined なら、入れ替えずにコピーを返します。この if の後では、二つとも string として扱えます。 -->

---

# 二冊がそろってから書き込む

前のスライドの `if` の直後からの続きです。

```ts
  // 書き換えるためのコピーを作る
  const copied = [...titles];
  // 二冊目の題名を先頭に入れる
  copied[0] = second;
  // 元の先頭の題名を二冊目に入れる
  copied[1] = first;
  // 入れ替えた一覧を返す
  return copied;
}
// 元の返却順の一覧を用意する
const titles: readonly string[] = ["海の図鑑", "星の地図"];
// 先頭の二冊を入れ替えた結果を表示する
console.log(swapFirstTwo(titles));
// => ["星の地図", "海の図鑑"]
// 元の一覧を表示する
console.log(titles);
// => ["海の図鑑", "星の地図"]
```

参考資料は[サバイバルTypeScript: 配列のスプレッド構文](https://typescriptbook.jp/reference/values-types-variables/array/spread-syntax-for-array)です。説明とコード例は教材用に作成しています。

<!-- ノート: 先に控えた second を位置ゼロへ、first を位置一へ代入します。一つ目を書き換えても、元の先頭は first に残っています。書き込むのは copied だけなので、titles の並びは変わりません。 -->

---

<!-- _class: summary -->
# まとめ

コピーした配列なら、角かっこの番号に代入して要素を書き換えられます。

<!-- ノート: コピーした配列なら、角かっこの番号に代入して要素を書き換えられます。 -->
