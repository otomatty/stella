---
sourceRefs: [SRC-typescriptbook-functions-assertion-functions, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-statements-unknown, SRC-mdn-js-typeof, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-statements-exception, SRC-mdn-js-return-20261119, SRC-typescriptbook-statements-never]
id: 9-2-2
title: 正常に戻ったあとで型を絞る
takeaway: "asserts 引数 is 型と書くと、関数が正常に戻ったあとで引数をその型として使えます。"
introduces: [アサーション関数]
requires: [型ガード関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 9-2-2 正常に戻ったあとで型を絞る

<!-- ノート: 町の図書室で、番号を確認してから受取窓口へ案内します。 -->

---

# 窓口番号が分からないと案内を続けられない

受け取った値は `unknown` です。
窓口番号として使うには、数値かどうかを最初に確認する必要があります。

<!-- ノート: 確認できない場合は、番号を使う処理に進めません。呼び出し側では、確認に続いて番号を使えるようにします。 -->

---

# 覚えること

asserts 引数 is 型と書くと、関数が正常に戻ったあとで引数をその型として使えます。

条件を満たさないときに例外を投げ、正常に戻ったあとの型を伝える関数を**アサーション関数**と呼びます。

<!-- ノート: asserts 引数 is 型と書くと、関数が正常に戻ったあとで引数をその型として使えます。 -->

---

# 数値でなければ例外を投げる

```ts
function requireDeskNo(input: unknown): asserts input is number {
  if (typeof input !== "number") {
    throw new Error("番号を確認"); // 失敗したら続きに進まない
  }
}
function deskNo(input: unknown): number {
  requireDeskNo(input);
  return input; // 確認のあとでは number
}
console.log(deskNo(3)); // => 3
```

<!-- ノート: input が数値なら throw を通らずに関数から戻ります。呼び出し側は return input へ進めます。数値でなければ例外を投げるので、この return には進みません。 -->

---

# 確認の次の行に進むかを追う

| 呼び出し | 確認の次の行 | 結果 |
| --- | --- | --- |
| `deskNo(3)` | 進む | 3 |
| `deskNo("東")` | 進まない | 例外（番号を確認） |

確認したい条件には、値の有無やオブジェクトの形も指定できます。

参考資料は[サバイバルTypeScriptの「アサーション関数」](https://typescriptbook.jp/reference/functions/assertion-functions)、[TypeScript Handbookの「Narrowing」](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)です。説明とコード例は教材用に作成しています。

<!-- ノート: 型ガード関数では true と false の分岐を使います。この例の関数は確認した値や真偽値を返さず、正常に戻るか例外を投げるかで確認結果を伝えます。確認条件を満たさなければ、必ず例外を投げます。 -->

---

<!-- _class: summary -->
# まとめ

asserts 引数 is 型と書くと、関数が正常に戻ったあとで引数をその型として使えます。

<!-- ノート: asserts 引数 is 型と書くと、関数が正常に戻ったあとで引数をその型として使えます。 -->
