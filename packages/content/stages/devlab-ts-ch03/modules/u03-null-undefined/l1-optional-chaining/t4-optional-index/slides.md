---
sourceRefs: [SRC-typescriptbook-values-types-variables-object-optional-chaining, SRC-typescriptlang-handbook-everyday-types-20261130, SRC-mdn-js-string-charat-20261130, SRC-typescriptbook-tsconfig-nouncheckedindexedaccess]
id: 3-1-4
title: 無いかもしれない文字列の添字を読む
takeaway: "?.[添字] と書くと、文字列が無いときは読み取りを止められます。"
introduces: []
requires: ["?.","オプショナルチェーン","null"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-4 無いかもしれない文字列の添字を読む

<!-- ノート: 棚コードの先頭の文字を、ラベルに使います。コードが未入力の場合と、空文字列の場合も確かめます。 -->

---

# コードがないときは先頭文字の代わりに記号を出す

棚のコードの先頭文字をラベルに使います。コードが未入力だったり、空文字列だったりする場合もあります。

<!-- ノート: 未入力のコードは、文字列として先頭を読めません。空文字列は文字列ですが、先頭の文字がありません。どちらの場合も、ラベルに出す代わりの記号が必要です。 -->

---

# 覚えること

?.[添字] と書くと、文字列が無いときは読み取りを止められます。

<!-- ノート: 添字で読むときは、疑問符とドットの後ろに角かっこを書きます。文字列が undefined なら、添字の読み取りを止めます。先頭の文字がない場合もあるので、読み取った結果を補って使います。 -->

---

# 棚コードの先頭を読み、なければ補う

```ts
// 棚コードの先頭をラベルに使う
function shelfInitial(shelfCode: string | undefined): string {
  // 先頭がなければ代わりの記号を使う
  return shelfCode?.[0] ?? "-";
}
// 未入力、空文字列、入力済みを確かめる
console.log(shelfInitial(undefined), shelfInitial(""), shelfInitial("E-2"));
// => "-" "-" "E"
```

<!-- ノート: 最初の undefined は読み取りが止まり、空文字列には先頭の文字がありません。どちらも結果が undefined なので、ハイフンを返します。E-2には先頭の文字があるため、Eを返します。 -->

---

# 先頭の文字がない場合を補わず返すと

```ts
// 先頭の文字を読んで返そうとする
function shelfInitial(shelfCode: string | undefined): string {
  // ?.だけでは戻り値からundefinedは消えない
  return shelfCode?.[0];
  // エラー: Type 'string | undefined' is not assignable to type 'string'.
  // Type 'undefined' is not assignable to type 'string'.
}
```

文字が無いことを呼び出し元へ伝えるなら、戻り値を `string | undefined` にできます。必ず文字列を返したいなら、`??` で補います。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: オプショナルチェーン](https://typescriptbook.jp/reference/values-types-variables/object/optional-chaining)

<!-- ノート: 先頭の文字が読めない場合は、結果に undefined が残ります。戻り値を string だけにすると、その結果は返せません。疑問符を二つ続けた記号で、代わりの文字列を補います。 -->

---

<!-- _class: summary -->
# まとめ

?.[添字] と書くと、文字列が無いときは読み取りを止められます。

<!-- ノート: 疑問符とドットの後ろに添字を書くと、文字列が無いときは読み取りを止められます。 -->

