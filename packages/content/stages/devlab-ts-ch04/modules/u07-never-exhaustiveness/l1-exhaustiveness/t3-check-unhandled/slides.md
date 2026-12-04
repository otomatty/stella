---
sourceRefs: [SRC-typescriptbook-statements-never, SRC-typescriptlang-handbook-narrowing-20261130, SRC-typescriptbook-statements-switch, SRC-mdn-js-json-stringify-20261204, SRC-mdn-js-switch-20261130, SRC-mdn-js-return-20261119, SRC-typescriptbook-statements-exception]
id: 7-1-3
title: 残りの候補が無いことを確かめる
takeaway: "switch の default で残った値を never 型の引数に渡すと、case の書き忘れを型検査で見つけられます。"
introduces: [網羅性のチェック]
requires: [never, JSON.stringify, switch, case, default]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-1-3 残りの候補が無いことを確かめる

<!-- ノート: 図書室で、閲覧券の区分に応じた案内を書きます。 -->

---

# 閲覧券の区分が増えることがある

閲覧券には当日券と予約券があります。新しい区分を追加したときは、案内の書き忘れにも気づきたい場面です。

<!-- ノート: 型に区分を追加するだけで、どこに分岐を足せばよいかを確認できる形にします。 -->

---

# 覚えること

switch の default で残った値を never 型の引数に渡すと、case の書き忘れを型検査で見つけられます。

<!-- ノート: 分岐がすべての候補を扱っているか型で確かめることを、網羅性のチェックと呼びます。残った候補が無ければ、その値の型は never です。 -->

---

# 候補を使い切った default から渡す

```ts
function rejectUnlistedPass(value: never): never {
  throw new Error(`対象外: ${JSON.stringify(value)}`);
}
function passGuide(pass: "day" | "hold"): string {
  switch (pass) {
    case "day":
      return "当日席";
    case "hold":
      return "予約席";
    default:
      return rejectUnlistedPass(pass); // 残りは never
  }
}
console.log(passGuide("day")); // => 当日席
```

<!-- ノート: day と hold を case でそれぞれ扱います。default には型の候補が残らないので、pass を never の引数に渡せます。実行時にここへ来た場合は、その値の JSON 表示を添えて Error を投げます。 -->

---

# 型に区分を増やすと未対応の候補が残る

引数の型を `"day" | "hold" | "tour"` に変えると、見学券の `"tour"` に対応する `case` が足りません。

`rejectUnlistedPass(pass)` の `pass` が型検査で止まります。

`Argument of type '"tour"' is not assignable to parameter of type 'never'.`

`case "tour"` にも案内を書くと、残りの候補がなくなります。

参考資料は[サバイバルTypeScriptの「never型」](https://typescriptbook.jp/reference/statements/never)、[TypeScript Handbook の「Narrowing」](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)、[サバイバルTypeScriptの「switch文」](https://typescriptbook.jp/reference/statements/switch)、[MDN の「JSON.stringify()」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify)です。説明とコード例は教材用に作成しています。

<!-- ノート: 型だけを変更すると、default に tour が残ります。default が書いてあっても、通常の区分を処理する case が漏れていることを型検査で発見できます。 -->

---

<!-- _class: summary -->
# まとめ

switch の default で残った値を never 型の引数に渡すと、case の書き忘れを型検査で見つけられます。

<!-- ノート: switch の default で残った値を never 型の引数に渡すと、case の書き忘れを型検査で見つけられます。 -->
