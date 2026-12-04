---
sourceRefs: [SRC-mdn-api-url-constructor-20261204, SRC-typescriptbook-statements-exception, SRC-mdn-js-try-catch-20261204]
id: 5-2-1
title: URL の文字列を読み取る
takeaway: "案内リンクを new URL(text) で読み、基準 URL が必要な入力の例外は catch で扱います。"
introduces: [URL]
requires: [try・catch]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-1 URL の文字列を読み取る

<!-- ノート: 町の図書室で、掲示板に載せる案内リンクの文字列を読み取ります。 -->

---

# 案内の行き先が途中から書かれていることがある

入力欄には `https://books.test/map` や `/map` が届きます。
掲示板には、単独で行き先が分かるリンクを載せます。

<!-- ノート: 基準になるページのアドレスは、この入力欄では受け取りません。 -->

---

# 覚えること

案内リンクを new URL(text) で読み、基準 URL が必要な入力の例外は catch で扱います。

URL はウェブページなどの場所を示すアドレスです。
`new URL(text)` は、文字列を解析して URL オブジェクトを作ります。

<!-- ノート: アドレスが単独で行き先を表すものを絶対 URL といいます。ほかのアドレスを基準に場所を表す相対参照を読むときは、基準 URL が必要です。 -->

---

# 案内リンクが読めたかを表示する

```ts
function mapLinkNotice(text: string): string {
  try {
    new URL(text); // 基準を渡さずに読み取る
    return "掲示可";
  } catch {
    return "リンク確認";
  }
}
const full = "https://books.test/map";
const path = "/map";
console.log(mapLinkNotice(full)); // => 掲示可
console.log(mapLinkNotice(path)); // => リンク確認
```

<!-- ノート: full は単独で解析できるので、次の return に進みます。path は基準が無いと行き先が定まらず、例外が出ます。 -->

---

# 同じ地図への入力を比べる

| 呼び出し | 入力の形 | 戻り値 |
| --- | --- | --- |
| `mapLinkNotice(full)` | 絶対 URL | 掲示可 |
| `mapLinkNotice(path)` | 基準が必要な相対参照 | リンク確認 |

この例で調べるのは URL として読めることです。

参考資料は[URL: URL() constructor](https://developer.mozilla.org/en-US/docs/Web/API/URL/URL)、[サバイバルTypeScript: 例外処理 (exception)](https://typescriptbook.jp/reference/statements/exception)です。説明とコード例は教材用に作成しています。

<!-- ノート: new URL が行うのは文字列の解析です。掲示可の表示では、ページにアクセスできるかまでは調べていません。 -->

---

<!-- _class: summary -->
# まとめ

案内リンクを new URL(text) で読み、基準 URL が必要な入力の例外は catch で扱います。

<!-- ノート: 案内リンクを new URL(text) で読み、基準 URL が必要な入力の例外は catch で扱います。 -->
