---
sourceRefs: [SRC-typescriptbook-values-types-variables-array-array-operations, SRC-typescriptbook-values-types-variables-array-type-annotation-of-array, SRC-typescriptbook-values-types-variables-array-how-to-loop-an-array]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 次のコードが表示する値はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t1-spread-arguments -->

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 配列の要素を引数に広げ、最も多かった冊数を表示する
console.log(Math.max(...counts));
```

- A. 数値の `12`
- B. 数値の `15`
- C. 配列の `[12, 8, 15]`

<details>
<summary>解答</summary>

**B** — `...counts` は、12、8、15 を 1 つずつの引数として渡します。`Math.max(12, 8, 15)` と同じ呼び出しなので、最大の数値 `15` が表示されます。

</details>

### Q2. 次のコードが表示する配列はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t2-push -->

```ts
// 指定した週までの、返却までの日数を返す関数
function dueDays(weeks: number): number[] {
  // 数値を入れる空の配列を用意する
  const result: number[] = [];
  // 1 週目から指定した週までくり返す
  for (let week = 1; week <= weeks; week++) {
    // その週の日数を配列の最後に足す
    result.push(week * 7);
  }
  // 日数を並べた配列を返す
  return result;
}
// 2 週までの日数を表示する
console.log(dueDays(2));
```

- A. `[14]`
- B. `[7, 14, 21]`
- C. `[7, 14]`

<details>
<summary>解答</summary>

**C** — `week` が 1 のときに `7`、2 のときに `14` を足します。`push` は配列の最後に要素を足すので、先に入れた `7` も残ります。`week` が 3 になると条件に合わず、くり返しが終わります。

</details>

### Q3. 次のコードが最後に表示する値はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t3-for-each -->

```ts
// 3 日間の貸出冊数を用意する
const counts = [12, 8, 15];
// 2 日目以降の合計を入れる変数を用意する
let later = 0;
// 冊数と位置を受け取ってくり返す
counts.forEach((count, i) => {
  // 位置が 1 以上なら、2 日目以降として扱う
  if (i >= 1) {
    // その日の冊数を合計に足す
    later += count;
  }
});
// 2 日目以降の合計を表示する
console.log(later);
```

- A. 数値の `23`
- B. 数値の `35`
- C. 数値の `15`

<details>
<summary>解答</summary>

**A** — `i` は 0、1、2 の順です。位置が 0 の 12 冊は足さず、位置が 1 の 8 冊と、位置が 2 の 15 冊を足します。`later` は 0、8、23 と変わります。

</details>

### Q4. 次のコードが表示する値はどれですか？
<!-- kind: single; skills: devlab-ts-ch02; topic: t4-every -->

```ts
// すべての日の貸出が 10 冊以上かを返す関数
function isBusyEveryDay(counts: readonly number[]): boolean {
  // 各日の冊数が 10 以上かを調べ、全体の結果を返す
  return counts.every((count) => count >= 10);
}
// 3 日間とも条件に合うかを表示する
console.log(isBusyEveryDay([12, 8, 15]));
```

- A. 配列の `[12, 15]`
- B. 真偽値の `true`
- C. 真偽値の `false`

<details>
<summary>解答</summary>

**C** — `every` は真偽値を 1 つ返します。8 冊の日は `count >= 10` が `false` になるので、全体の結果も `false` です。条件に合う日があっても、すべての日が合わなければ `true` にはなりません。

</details>
