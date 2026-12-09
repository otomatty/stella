---
id: 4-4-2
title: 失敗を集めてまとめて伝える
takeaway: "失敗を一覧に集め、AggregateError の errors にまとめて、1 つの例外で伝えます。"
introduces: [AggregateError]
requires: [原因の連鎖]
header: "開発ラボG 課題 第1部"
sourceRefs: [SRC-mdn-js-aggregateerror-20261209, SRC-mdn-js-aggregateerror-constructor-20261209, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-array-push, SRC-typescriptbook-statements-exception, SRC-mdn-js-instanceof-20261204, SRC-mdn-js-throw-20261201]
---

<!-- _class: lead -->
# 4-4-2 失敗を集めてまとめて伝える

<!-- ノート: 複数の予約欄を最後まで調べ、一回の案内で直す箇所を伝えたい。 -->

---

# まとめて伝える

複数の予約欄を最後まで調べ、一回の案内で直す箇所を伝えたい。

<!-- ノート: 途中の失敗を残しながら、検査を最後まで続けるにはどう書けばよいでしょうか。 -->

---

# 覚えること

失敗を一覧に集め、AggregateError の errors にまとめて、1 つの例外で伝えます。

<!-- ノート: 失敗を一覧に集め、AggregateError の errors にまとめて、1 つの例外で伝えます。 -->

---

# 失敗を集める

```ts
function collectFailures(list: number[]): unknown[] {
  const failures: unknown[] = [];
  for (const minutes of list) {
    try {
      checkMinutes(minutes);
    } catch (failure) {
      failures.push(failure);
    }
  }
  return failures;
}
console.log(collectFailures([10, 60, 150]).length); // 2
```

ループの中で `catch` した失敗を `push` で集めると、最後まで調べられます。

<!-- ノート: 失敗を集めます。 -->

---

# 1 つの例外にまとめる

```ts
function checkAll(list: number[]): void {
  const failures = collectFailures(list);
  if (failures.length > 0) {
    throw new AggregateError(
      failures, "予約を確認してください");
  }
}

try {
  checkAll([10, 60, 150]);
} catch (failure) {
  if (failure instanceof AggregateError) {
    console.log(failure.errors.length); // 2
  }
}
```

`AggregateError` に一覧と案内文を渡して投げ、呼び出し元は `errors` を読みます。

<!-- ノート: まとめて伝えます。 -->

---

<!-- _class: summary -->
# まとめ

失敗を一覧に集め、AggregateError の errors にまとめて、1 つの例外で伝えます。

<!-- ノート: 失敗を一覧に集め、AggregateError の errors にまとめて、1 つの例外で伝えます。 -->
