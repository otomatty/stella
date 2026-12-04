---
sourceRefs: [SRC-typescriptbook-statements-for-of, SRC-mdn-js-subtraction-assignment-20261204, SRC-typescriptbook-values-types-variables-array-how-to-access-elements-in-an-array, SRC-mdn-js-array-push, SRC-oida-typescript-array-includes, SRC-mdn-js-array-slice-20261203]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 注文後の残り予算は、どの順に並びますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t1-running-values -->

予算は 9 千円です。2 千円、4 千円、1 千円の順に購入費を引き、そのつど引いたあとの残額を追加します。

- A. `[9, 7, 3]`
- B. `[7, 3, 2]`
- C. `[2, 6, 7]`

<details>
<summary>解答</summary>

**B** — 9 から 2 を引いて 7、次に 4 を引いて 3、最後に 1 を引いて 2 です。最初の予算や購入費の累計を記録する手順とは、保存する値が違います。

</details>

### Q2. 全室の棚札と点検結果を組にすると、どの棚札が残りますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t2-paired-indices, t3-nested-loops -->

部屋ごとの棚札は `[[4, 7], [], [9]]` です。二重ループで部屋順に棚札を集めると、点検結果の並びと同じ順になります。点検結果は先頭から 2 件あり、同じ添字に点検結果がある棚札だけを使います。

- A. 4、7、9
- B. 4、7
- C. 4、9

<details>
<summary>解答</summary>

**B** — 空の部屋では棚札を追加せず、一覧は 4、7、9 の順になります。点検結果があるのは添字 0 と 1 なので、4 と 7 が残ります。

</details>

### Q3. 利用した会員の番号は、どの順に並びますか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t4-seen-values -->

貸出記録は `[12, 8, 12, 6]` です。先頭から読み、結果の配列にまだ無い番号を追加します。

- A. `[8, 12, 6]`
- B. `[12, 8, 12, 6]`
- C. `[12, 8, 6]`

<details>
<summary>解答</summary>

**C** — 最初の 12、次の 8 を追加します。2 回目の 12 はすでに結果の配列にあるので追加しません。最後の 6 を加え、最初に現れた順を保ちます。

</details>

### Q4. 2 ページ目に入る予約番号はどれですか？
<!-- kind: single; skills: devlab-ts-ch04; topic: t5-slice-by-step -->

予約番号は `[4, 7, 9, 6]` です。1 ページに 3 件ずつ載せ、2 ページ目を `bookings.slice(3, 6)` で取り出します。

- A. `[9, 6]`
- B. `[]`
- C. `[6]`

<details>
<summary>解答</summary>

**C** — 添字 3 の 6 が 2 ページ目の先頭です。終端の 6 が一覧の長さを超えているので、存在する残りの要素だけを取り出します。添字 2 の 9 は 1 ページ目に入ります。

</details>
