---
sourceRefs: [SRC-typescriptbook-builtin-api-date, SRC-mdn-js-date-to-isostring, SRC-typescriptbook-values-types-variables-object-optional-chaining, SRC-mdn-js-date, SRC-mdn-js-string-slice, SRC-typescriptbook-statements-control-flow-analysis-and-type-guard]
id: 3-2-4
title: 日付を「年-月-日」の文字列にする
takeaway: "Date は、toISOString().slice(0, 10) でUTCの「年-月-日」にできます。"
introduces: ["Date","toISOString"]
requires: ["null","?.","オプショナルチェーン"]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-2-4 日付を「年-月-日」の文字列にする

<!-- ノート: 本を返した日時から、返却日だけの一覧を作ります。UTCを基準にして、年、月、日の文字列にします。 -->

---

# 返却日時を同じ基準の日付で一覧にする

本を返した日時から、返却日の一覧を作ります。日時の時差が違っていても、同じ基準の日付で表示したい場面です。

<!-- ノート: 日時には時刻や時差も含まれています。そのままでは返却日だけの一覧にならないので、基準をそろえて日付を取り出します。 -->

---

# 覚えること

Date は、toISOString().slice(0, 10) でUTCの「年-月-日」にできます。

<!-- ノート: Date は日時を扱う値です。toISOString は、その日時をUTCの文字列にします。slice で先頭の10文字を取り出すと、年、月、日の表示になります。 -->

---

# 返却日時から日付の10文字を取り出す

```ts
// UTCで返却日時を用意する
const returnedAt = new Date("2026-11-30T00:00:00Z");
// UTCの日時全体を表示する
console.log(returnedAt.toISOString());
// => "2026-11-30T00:00:00.000Z"
// 先頭10文字の日付だけを取り出す
console.log(returnedAt.toISOString().slice(0, 10));
// => "2026-11-30"
```

<!-- ノート: new Date で、2026年11月30日のUTCの午前0時を用意します。最初の表示には、日付に続いて時刻も含まれます。次の表示では slice で先頭10文字を取り出すので、日付だけが残ります。 -->

---

# 返却日時がないまま文字列にすると

```ts
// 返却前なら日時がnullのまま
function returnedDateText(returnedAt: Date | null): string {
  // nullの可能性を残して呼び出すとエラー
  return returnedAt.toISOString().slice(0, 10);
  // エラー: 'returnedAt' is possibly 'null'.
}
```

`Date | null` なら、日時が無い場合も扱います。`returnedAt?.toISOString().slice(0, 10) ?? "未返却"` と書けば、日時のある場合だけ日付を作れます。

説明とコード例は教材用に作成しています。

- [サバイバルTypeScript: Date](https://typescriptbook.jp/reference/builtin-api/date)
- [MDN: Date.prototype.toISOString()](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString)
- [サバイバルTypeScript: オプショナルチェーン](https://typescriptbook.jp/reference/values-types-variables/object/optional-chaining)

<!-- ノート: returnedAt が null かもしれないため、そのままメソッドを呼ぶと型のエラーになります。returnedAt の直後に疑問符とドットを置き、日時があるときだけ処理します。日時がない場合は、疑問符を二つ続けた記号で未返却という表示を補います。 -->

---

<!-- _class: summary -->
# まとめ

Date は、toISOString().slice(0, 10) でUTCの「年-月-日」にできます。

<!-- ノート: Date を toISOString で文字列にし、slice で先頭10文字を取り出します。UTCの年、月、日を表示できます。 -->
