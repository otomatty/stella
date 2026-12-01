---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-typescriptbook-values-types-variables-array-array-operations]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 二つの console.log が表示する配列の組はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-array-spread -->

```ts
// 元の返却棚の一覧を用意する
const titles: readonly string[] = ["海の図鑑", "星の地図"];
// 返ってきた本を先頭に足した一覧を作る
const recentFirst = ["森の手紙", ...titles];
// 新しい一覧を表示する
console.log(recentFirst);
// 元の一覧を表示する
console.log(titles);
```

- A. どちらも `["森の手紙", "海の図鑑", "星の地図"]`
- B. `["森の手紙", "海の図鑑", "星の地図"]` と `["海の図鑑", "星の地図"]`
- C. `["海の図鑑", "星の地図", "森の手紙"]` と `["海の図鑑", "星の地図"]`

<details>
<summary>解答</summary>

**B** — 最初に titles に二冊を用意します。次の行で、新しい配列の先頭に「森の手紙」を置き、その後ろに titles の二冊を写します。recentFirst は三冊になりますが、titles に足していないので、最後の表示は元の二冊です。

</details>

### Q2. slice が取り出す配列はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t2-array-slice -->

```ts
// 返却棚の四冊を用意する
const titles: readonly string[] = ["海の図鑑", "星の地図", "森の手紙", "川の音"];
// 位置 1 から、最後の要素の手前までを取り出して表示する
console.log(titles.slice(1, -1));
```

- A. `["海の図鑑", "星の地図", "森の手紙"]`
- B. `["星の地図", "森の手紙", "川の音"]`
- C. `["星の地図", "森の手紙"]`

<details>
<summary>解答</summary>

**C** — 四冊の位置は 0、1、2、3 です。開始の 1 は「星の地図」、終わりの -1 は最後の「川の音」の位置を指します。終わりの位置を含まないので、位置 1 と位置 2 だけを取り出します。元の titles は変わりません。

</details>

### Q3. 次のコードは `["海の図鑑 (予約あり)", "星の地図"]` を表示します。
<!-- kind: boolean; skills: devlab-ts-ch02; topic: t3-index-callback -->

```ts
// 返却棚の二冊を用意する
const titles: readonly string[] = ["海の図鑑", "星の地図"];
// 先頭だけに予約の印を付ける
const marked = titles.map((title, i) => (i === 0 ? `${title} (予約あり)` : title));
// 作った一覧を表示する
console.log(marked);
```

- A. 正しい
- B. 誤り

<details>
<summary>解答</summary>

**A** — 最初の題名では i が 0 なので、「海の図鑑」に印を付けた文字列を返します。二冊目では i が 1 なので、元の「星の地図」を返します。map はこの二つを順に入れた新しい配列を作ります。

</details>
