---
sourceRefs: [SRC-typescriptbook-values-types-variables-const-assertion, SRC-typescriptbook-values-types-variables-object-readonly-vs-const, SRC-typescriptbook-values-types-variables-type-inference, SRC-typescriptbook-values-types-variables-literal-types]
id: 7-1-2
title: オブジェクトに as const を付ける
takeaway: "オブジェクトリテラルに as const を付けると、プロパティが読み取り専用になり、値がリテラル型に保たれます。"
introduces: []
requires: ["as const","リテラル型"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-1-2 オブジェクトに as const を付ける

<!-- ノート: 短期貸出を7日、長期貸出を14日として、設定を一つにまとめます。決めた日数を型に残し、書き換えを制限します。 -->

---

# 決めた貸出日数を書き換えたくない

短期貸出は7日、長期貸出は14日と決めました。設定の値を、コードの途中で書き換えないようにしたい場面です。

<!-- ノート: const で設定を作っても、オブジェクトのプロパティには代入できます。途中で日数を変えるコードを、型検査で見つける必要があります。 -->

---

# 覚えること

オブジェクトリテラルに as const を付けると、プロパティが読み取り専用になり、値がリテラル型に保たれます。

<!-- ノート: オブジェクトリテラルに as const を付けると、各プロパティは読み取り専用です。short の型は数値全体ではなく、値の 7 に限定されます。 -->

---

# 短期貸出の日数を7の型で受け取る

```ts
// 貸出区分ごとの日数を定義する
const LOAN_DAYS = { short: 7, long: 14 } as const;
// short の型が 7 であることを確かめる
const shortDays: 7 = LOAN_DAYS.short;
// 貸出日数を表示する
console.log(shortDays);
// => 7
```

<!-- ノート: LOAN_DAYS の short を、7 だけを受け取る変数に入れます。short の型も 7 なので、代入できます。最後の行でその値を表示すると、7 が出ます。 -->

---

# 読み取り専用の貸出日数に代入すると

```ts
// 貸出区分ごとの日数を定義する
const LOAN_DAYS = { short: 7, long: 14 } as const;
// 貸出日数を書き換えようとする
LOAN_DAYS.short = 7;
// エラー: Cannot assign to 'short' because it is a read-only property.
```

同じ `7` を代入する場合でも、読み取り専用のプロパティには代入できません。

- [サバイバルTypeScript: constアサーション「as const」](https://typescriptbook.jp/reference/values-types-variables/const-assertion)

説明とコード例は教材用に作成しています。

<!-- ノート: short は読み取り専用なので、代入する行がエラーになります。同じ 7 を入れる場合も、書き換えの操作は許されません。値を使うだけなら、代入をやめて short を読み取ります。 -->

---

<!-- _class: summary -->
# まとめ

オブジェクトリテラルに as const を付けると、プロパティが読み取り専用になり、値がリテラル型に保たれます。

<!-- ノート: オブジェクトリテラルに as const を付けると、プロパティが読み取り専用になり、値がリテラル型に保たれます。 -->
