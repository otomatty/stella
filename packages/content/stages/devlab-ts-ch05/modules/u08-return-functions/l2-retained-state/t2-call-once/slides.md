---
sourceRefs: [SRC-mdn-js-closures-20261205, SRC-typescriptbook-functions-callback-functions, SRC-mdn-api-console-log-20261205, SRC-mdn-js-return-20261119, SRC-mdn-js-logical-not-20261119, SRC-typescriptbook-statements-if-else, SRC-mdn-js-json-stringify-20261204]
id: 8-2-2
title: 初回だけ実行した結果を覚える
takeaway: "処理を終えたかと結果を別々に覚えると、初回の結果を次の呼び出しでも返せます。"
introduces: []
requires: [クロージャ]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 8-2-2 初回だけ実行した結果を覚える

<!-- ノート: 町の図書室の受付端末は、その日の開館案内を初めて表示するときに読み出します。 -->

---

# 開館案内を何度も読み直さずに表示する

案内を表示するたび、同じ文を読み直す手間を省きたい場面です。
案内する事項がない日は、読み出した結果が空文字列になります。

<!-- ノート: 空文字列の案内でも、読み出し済みであればその結果を使います。 -->

---

# 覚えること

処理を終えたかと結果を別々に覚えると、初回の結果を次の呼び出しでも返せます。

`ready` には読み出し済みかを、`notice` には案内文を入れます。

<!-- ノート: 初回は案内を取得し、その結果を入れたあとで ready を true にします。次からは保存した案内を返します。 -->

---

# 読み出し済みかを真偽値で覚える

```ts
function keepNotice(readNotice: () => string): () => string {
  let ready = false;
  let notice = "";
  return () => {
    if (!ready) {
      notice = readNotice(); // 初回だけ読み出す
      ready = true;
    }
    return notice;
  };
}
```

<!-- ノート: readNotice は先に受け取っておく関数です。keepNotice を呼ぶと表示用の関数ができ、初めてそれを呼んだときに readNotice が動きます。 -->

---

# 空文字列も読み出し済みとして扱う

```ts
const show = keepNotice(() => {
  console.log("読込");
  return "";
});
console.log(JSON.stringify(show())); // => 読込、次の行に ""
console.log(JSON.stringify(show())); // => ""
```

「読込」は一度だけ表示され、どちらの呼び出しも空文字列を返します。`JSON.stringify` で空文字列を `""` と表示します。
前の例に続けて実行します。

参考資料は[MDN「Closures」](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures)、[サバイバルTypeScript「コールバック関数」](https://typescriptbook.jp/reference/functions/callback-functions)です。説明とコード例は教材用に作成しています。

<!-- ノート: 最初の案内は空ですが、ready は true です。2 回目は readNotice を呼ばずに保存した空文字列を返します。数値の 0 を結果に持つ場合も、実行済みかを別に記録できます。 -->

---

<!-- _class: summary -->
# まとめ

処理を終えたかと結果を別々に覚えると、初回の結果を次の呼び出しでも返せます。

<!-- ノート: 処理を終えたかと結果を別々に覚えると、初回の結果を次の呼び出しでも返せます。 -->
