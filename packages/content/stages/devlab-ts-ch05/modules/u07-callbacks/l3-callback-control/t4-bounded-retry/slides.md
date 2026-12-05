---
sourceRefs: [SRC-typescriptbook-functions-callback-functions, SRC-mdn-js-for-20261204, SRC-mdn-js-return-20261119, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-statements-if-else]
id: 7-3-4
title: 回数を決めて成功まで試す
takeaway: "試行番号を 1 から上限まで渡し、コールバック関数が true を返した回で終わります。"
introduces: []
requires: [コールバック関数]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 7-3-4 回数を決めて成功まで試す

<!-- ノート: 町の図書室で、受け取り用ロッカーを開ける操作を試します。 -->

---

# 開錠できる回は試すまで分からない

開錠の操作は最大 3 回です。開けられた回で操作を終え、開かなかった場合は受付で確認します。

<!-- ノート: 例では 1 回目は開かず、2 回目で開くものとします。そのとき 3 回目を実行するかを追います。 -->

---

# 覚えること

試行番号を 1 から上限まで渡し、コールバック関数が true を返した回で終わります。

<!-- ノート: for の変数を 1 から始め、上限の回も含めます。途中で開いた場合はそこで返り、最後まで開かなければ false を返します。 -->

---

# 回数を伝えて開錠を試す

```ts
function unlock(
  limit: number, openLocker: (attempt: number) => boolean,
): boolean {
  for (let attempt = 1; attempt <= limit; attempt++) {
    if (openLocker(attempt)) {
      return true; // 開いた回で終える
    }
  }
  return false;
}
const opens = (attempt: number): boolean => attempt === 2;
console.log(unlock(3, opens)); // => true
console.log(unlock(1, opens)); // => false
console.log(unlock(0, opens)); // => false
```

<!-- ノート: 上限が 3 の場合、1 回目は false で続き、2 回目で true を返します。上限が 1 なら 1 回目だけ、上限が 0 なら 1 回も試しません。 -->

---

# 開始番号と終了条件をそろえる

| やりたいこと | 指定回数が 3 のときに使う番号 | 終わるとき |
| --- | --- | --- |
| 1 から数え、成功まで試す | 1、2、3 のうち成功した回まで | 成功するか、3 回試す |
| 0 から数え、指定回数だけ呼ぶ | 0、1、2 | 3 回呼ぶ |

0 から数えてちょうど 3 回呼ぶ場合は、番号が 3 **未満**の間だけ実行します。

参考資料は[サバイバルTypeScript: コールバック関数 (callback-functions)](https://typescriptbook.jp/reference/functions/callback-functions)、[for](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for)、[return](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return#description)です。説明とコード例は教材用に作成しています。

<!-- ノート: 番号を 0 から始めて上限以下にすると、上限の番号まで実行して 1 回多くなります。処理の回数と渡す番号を分けて考え、for の開始と条件を選びます。 -->

---

<!-- _class: summary -->
# まとめ

試行番号を 1 から上限まで渡し、コールバック関数が true を返した回で終わります。

<!-- ノート: 試行番号を 1 から上限まで渡し、コールバック関数が true を返した回で終わります。 -->
