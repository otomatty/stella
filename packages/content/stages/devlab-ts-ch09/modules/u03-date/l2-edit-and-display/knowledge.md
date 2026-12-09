---
sourceRefs: [SRC-mdn-js-date-get-time-20261209, SRC-mdn-js-date-set-date-20261209, SRC-mdn-js-string-pad-start-20261209, SRC-typescriptbook-builtin-api-regexp, SRC-mdn-js-date]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q1. 表示される値はどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-copy-shift -->

```ts
const first = new Date(2026, 1 - 1, 31, 10);
const next = new Date(first.getTime());
next.setDate(next.getDate() + 1);
console.log(first.getDate(), next.getMonth() + 1, next.getDate());
```

- A. 31 2 1
- B. 31 1 32
- C. 1 2 1

<details>
<summary>解答</summary>

**A** — コピーの日に 1 を足した 32 日は、2 月 1 日に繰り上がります。元の `first` は 31 日のままです。

</details>

### Q2. 表示される時分はどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-format-parts -->

```ts
const pad = (n: number): string => String(n).padStart(2, "0");
console.log(`${pad(3)}:${pad(45)}`);
```

- A. 3:45
- B. 03:45
- C. 03:045

<details>
<summary>解答</summary>

**B** — `padStart(2, "0")` は、1 桁の 3 の先頭に 0 を足して `"03"` にします。45 はすでに 2 桁なので変わりません。

</details>

### Q3. 表示されるのはどれですか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t3-parse-local -->

```ts
function parseLocal(text: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (match === null) throw new Error(`形が違います: ${text}`);
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}
try {
  parseLocal("2026-5-12");
} catch (error) {
  if (error instanceof Error) console.log(error.message);
}
```

- A. 形が違います: 2026-5-12
- B. 何も表示しない
- C. 月が 5 の Date を表示する

<details>
<summary>解答</summary>

**A** — 月が 1 桁なので `(\d{2})` に一致せず、`exec` は `null` を返します。投げた `Error` の `message` を表示します。

</details>
