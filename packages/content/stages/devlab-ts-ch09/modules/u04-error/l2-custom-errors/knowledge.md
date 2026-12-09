---
title: 独自のエラー 確認クイズ
sourceRefs: [SRC-mdn-js-classes-extends-20261209, SRC-mdn-js-super-20261209, SRC-mdn-js-error-20261209, SRC-mdn-js-error-message-20261204, SRC-mdn-js-error-name-20261204, SRC-typescriptbook-object-oriented-class-class-inheritance, SRC-typescriptbook-statements-exception, SRC-mdn-js-instanceof-20261204, SRC-typescriptbook-object-oriented-class-instanceof-operator, SRC-typescriptbook-statements-unknown, SRC-mdn-js-string-function]
---

## 知識問題

理解の自己確認です。選考の判定には使いません。

### Q3. 最後の行では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t1-extend-error -->

```ts
class BookingFieldError extends Error {
  constructor(readonly field: string, detail: string) {
    super(detail);
    this.name = "BookingFieldError";
  }
}
const failure = new BookingFieldError("room", "部屋が空です");
console.log(failure.message);
```

- A. room
- B. BookingFieldError
- C. 部屋が空です

<details>
<summary>解答</summary>

**C** — `super(detail)` で渡した文が `message` になります。`room` は `field`、`BookingFieldError` は `name` に入っています。

</details>

### Q4. 最後の行では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t2-subtypes -->

```ts
class BookingCodeError extends Error {}
class RoomUnavailable extends BookingCodeError {}
const failure = new RoomUnavailable("A1 は使えません");
console.log(failure instanceof BookingCodeError, failure instanceof Error);
```

- A. true true
- B. true false
- C. false true

<details>
<summary>解答</summary>

**A** — `extends` でつないだ先は、親にも `Error` にも数えられます。どちらの `instanceof` も真です。

</details>

### Q5. 最後の行では何が記録されますか？
<!-- kind: single; skills: devlab-ts-ch09; topic: t3-log-record -->

```ts
function recordOf(failure: unknown): { name: string; message: string } {
  return failure instanceof Error
    ? { name: failure.name, message: failure.message }
    : { name: "Unknown", message: String(failure) };
}
console.log(recordOf("満室").name);
```

- A. 満室
- B. Unknown
- C. Error

<details>
<summary>解答</summary>

**B** — 文字列は `Error` ではないので、`instanceof` が偽になり、後ろの枝の `name` が使われます。

</details>

