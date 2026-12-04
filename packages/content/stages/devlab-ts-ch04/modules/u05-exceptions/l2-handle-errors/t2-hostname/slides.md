---
sourceRefs: [SRC-mdn-api-url-hostname-20261204, SRC-mdn-api-url-constructor-20261204, SRC-mdn-js-return-20261119, SRC-mdn-api-url-host-20261204, SRC-mdn-api-url-pathname-20261204, SRC-mdn-api-url-port-20261204]
id: 5-2-2
title: URL からホスト名を読む
takeaway: "読み取った案内リンクから、hostname でホスト名を取り出します。"
introduces: [hostname]
requires: [URL]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-2-2 URL からホスト名を読む

<!-- ノート: 町の図書室で、案内リンクに行き先のホスト名を添えます。 -->

---

# 同じ案内先でもページの場所は変わる

図書室のサイトには地図と開室時間のページがあります。
リンクの横には、どちらも同じ行き先の名前を出します。

<!-- ノート: アドレスの後ろにはページを示す部分があります。リンク全体から、表示に使う部分だけを読みます。 -->

---

# 覚えること

読み取った案内リンクから、hostname でホスト名を取り出します。

`hostname` は、URL が指すホストの名前を文字列で返すプロパティです。
この例のホスト名は `books.test` です。

<!-- ノート: hostname で取り出せるのはドメイン名や IP アドレスの部分です。ページのパスや接続先を指定するポート番号は含みません。 -->

---

# 読み取った URL から名前を取り出す

```ts
function guideSite(link: URL): string {
  return link.hostname; // ホスト名の部分を読む
}
const map = new URL("https://books.test/map");
const hours = new URL("https://books.test:8443/hours");
console.log(guideSite(map)); // => books.test
console.log(guideSite(hours)); // => books.test
```

<!-- ノート: ここでは読み取り済みの URL を引数で受け取ります。地図と開室時間のリンクから、同じホスト名が得られます。 -->

---

# パスとポート番号を区別する

| 呼び出し | 元のアドレス | 戻り値 |
| --- | --- | --- |
| `guideSite(map)` | `https://books.test/map` | books.test |
| `guideSite(hours)` | `https://books.test:8443/hours` | books.test |

参考資料は[URL: hostname property](https://developer.mozilla.org/en-US/docs/Web/API/URL/hostname)、[URL: URL() constructor](https://developer.mozilla.org/en-US/docs/Web/API/URL/URL)です。説明とコード例は教材用に作成しています。

<!-- ノート: 開室時間のリンクにはポート番号の 8443 とパスの /hours が続きます。hostname を読むと、どちらも表示に含まれません。 -->

---

<!-- _class: summary -->
# まとめ

読み取った案内リンクから、hostname でホスト名を取り出します。

<!-- ノート: 読み取った案内リンクから、hostname でホスト名を取り出します。 -->
