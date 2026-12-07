---
sourceRefs: [SRC-typescriptbook-type-reuse-utility-types-record, SRC-typescriptbook-values-types-variables-object-index-signature, SRC-typescriptbook-values-types-variables-object-optional-chaining]
id: 5-2-1
title: キーが決まらない Record
takeaway: "Record<string, number> から無い名前を読むと number | undefined になるので、?? 0 で 0 回として扱えます。"
introduces: []
requires: [Record]
header: "開発ラボG 課題 第1部"
---

<!-- _class: lead -->
# 5-2-1 キーが決まらない Record

<!-- ノート: 町の図書室の貸出回数を、会員の名前ごとに持ちます。 -->

---

# 名前ごとの貸出回数を持ちたい

会員の名前ごとに、借りた回数を記録します。Aki さんは 3 回借りています。
まだ借りていない Mio さんは、0 回として扱いたい場面です。

<!-- ノート: 名前はあとから増えるので、キーの名前を前もって決められません。 -->

---

# 覚えること

Record<string, number> から無い名前を読むと number | undefined になるので、?? 0 で 0 回として扱えます。

Record<string, number> は、インデックスシグネチャ { [name: string]: number } と同じ意味の型です。

<!-- ノート: 02章のインデックスシグネチャと同じ形です。無い名前を読むと undefined になります。 -->

---

# 無い名前を 0 回として読む

```ts
const loans: Record<string, number> = { Aki: 3 };
const same: { [name: string]: number } = { Aki: 3 }; // 同じ形
const mio = loans["Mio"]; // number | undefined
console.log(mio ?? 0); // => 0
```

<!-- ノート: Mio は記録に無いので undefined が入ります。?? 0 を付けると、0 回として使えます。 -->

---

# 読む名前を変えて確かめる

| 式 | 値 |
| --- | --- |
| `loans["Aki"] ?? 0` | `3` |
| `loans["Mio"]` | `undefined` |
| `loans["Mio"] ?? 0` | `0` |

参考資料は[サバイバルTypeScript「Record<Keys, Type>」](https://typescriptbook.jp/reference/type-reuse/utility-types/record)、[同「インデックス型」](https://typescriptbook.jp/reference/values-types-variables/object/index-signature)、[同「オプショナルチェーン」](https://typescriptbook.jp/reference/values-types-variables/object/optional-chaining)です。説明とコード例は教材用に作成しています。

<!-- ノート: 記録にある名前はその回数、無い名前は ?? 0 で 0 になります。 -->

---

<!-- _class: summary -->
# まとめ

Record<string, number> から無い名前を読むと number | undefined になるので、?? 0 で 0 回として扱えます。

<!-- ノート: Record<string, number> から無い名前を読むと number | undefined になるので、?? 0 で 0 回として扱えます。 -->
