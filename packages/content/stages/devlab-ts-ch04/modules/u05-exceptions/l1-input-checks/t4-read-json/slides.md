---
sourceRefs: [SRC-mdn-js-json-parse-20261204, SRC-typescriptbook-statements-exception, SRC-mdn-js-try-catch-20261204, SRC-mdn-js-return-20261119]
id: 5-1-4
title: JSON の文字列から値を読み取る
takeaway: "保存した棚の情報は JSON.parse で値に戻し、JSON の形が崩れていたら catch で扱います。"
introduces: [JSON.parse]
requires: [try・catch]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-4 JSON の文字列から値を読み取る

<!-- ノート: 町の図書室で、文字列として保存した棚の情報を読み込みます。 -->

---

# 保存された棚の情報を端末で読み直す

棚の記号と冊数を、一つの文字列として保管しています。
保存データの末尾が欠けると、端末で読めないことがあります。

<!-- ノート: 正しく保存された場合と、書きかけのまま残った場合を比べます。 -->

---

# 覚えること

保存した棚の情報は JSON.parse で値に戻し、JSON の形が崩れていたら catch で扱います。

JSON は、数値や配列、オブジェクトなどの値を文字列で表す形式です。
`JSON.parse(text)` は文字列を読み、表されている値を返します。

<!-- ノート: 文字列が JSON の文法に合わない場合、JSON.parse は例外を投げます。 -->

---

# 棚の記号と冊数を読む

```ts
function readShelf(text: string): string {
  try {
    JSON.parse(text); // 棚の情報を読み込む
    return "読取済み";
  } catch {
    return "読取不可";
  }
}
const saved = '["B",3]';
const broken = '["B",3';
console.log(readShelf(saved)); // => 読取済み
console.log(readShelf(broken)); // => 読取不可
```

<!-- ノート: saved を読むと文字列の B と数値の 3 が並んだ配列になります。broken は閉じ角かっこが無いため、catch に進みます。 -->

---

# 読めることと中身の確認は別の段階

```ts
const saved = '["B",3]';
// 読み取れる文字列を渡し、配列になったことを表示する
console.log(JSON.parse(saved)); // => ["B", 3]
```

`JSON.parse` は配列を返します。`readShelf` は読み取れたかを表す案内を返します。

参考資料は[JSON.parse()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)、[サバイバルTypeScript: 例外処理 (exception)](https://typescriptbook.jp/reference/statements/exception)です。説明とコード例は教材用に作成しています。

<!-- ノート: JSON として読めるだけでは、欲しい項目がそろっているかは分かりません。ここでは配列になったことを表示し、棚の記号や冊数を個別に取り出す処理は書きません。 -->

---

<!-- _class: summary -->
# まとめ

保存した棚の情報は JSON.parse で値に戻し、JSON の形が崩れていたら catch で扱います。

<!-- ノート: 保存した棚の情報は JSON.parse で値に戻し、JSON の形が崩れていたら catch で扱います。 -->
