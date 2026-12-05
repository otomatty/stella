---
sourceRefs: [SRC-typescriptbook-functions-function-parameters, SRC-typescriptbook-functions-void-type, SRC-typescriptbook-functions-function-declaration, SRC-typescriptbook-functions-function-is-a-value, SRC-mdn-api-console-log-20261205]
id: 2-2-3
title: 処理が空の関数を書く
takeaway: "呼び出しても何も行わない関数は、引数と本体を空にして戻り値の型を void にします。"
introduces: []
requires: []
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-2-3 処理が空の関数を書く

<!-- ノート: 町の図書室で、閲覧席の案内を出さない受付端末の動きを考えます。 -->

---

# 案内を出さずに受付を続ける

受付には、閲覧席の案内を行う位置があります。
この端末では案内を表示せず、そのまま次の処理へ進みます。

<!-- ノート: 呼び出したときに、画面への表示や記録の更新を一切行わない関数を用意します。 -->

---

# 覚えること

呼び出しても何も行わない関数は、引数と本体を空にして戻り値の型を void にします。

<!-- ノート: 丸かっこの中に引数を書かず、波かっこの中に処理を書きません。丸かっこのあとの void は、呼び出し元へ結果を渡さないことを表します。 -->

---

# 引数と本体を空にして呼び出す

```ts
function skipDeskNotice(): void {
  // この端末では案内を出さない
}
console.log("受付前"); // => 受付前
skipDeskNotice();
console.log("受付後"); // => 受付後
```

<!-- ノート: 空の丸かっこで関数を呼び出します。この関数は案内を表示しません。関数の終わりまで進んだら、呼び出しの次の行で受付後と表示します。 -->

---

# 呼び出したときの動きを確かめる

| 呼び出し | 関数が行う処理 | 実行時の値 |
| --- | --- | --- |
| `skipDeskNotice()` | なし | `undefined` |

本体のコメントには、空にしている理由を書けます。コメントは実行されません。

参考資料は[サバイバルTypeScriptの「戻り値がない関数とvoid型」](https://typescriptbook.jp/reference/functions/void-type)です。説明とコード例は教材用に作成しています。

<!-- ノート: この関数は値を返す return がないまま終わり、JavaScript の実行時には undefined になります。TypeScript の型注釈には void を書き、呼び出し元では結果として利用せず、呼び出しだけを書きます。 -->

---

<!-- _class: summary -->
# まとめ

呼び出しても何も行わない関数は、引数と本体を空にして戻り値の型を void にします。

<!-- ノート: 呼び出しても何も行わない関数は、引数と本体を空にして戻り値の型を void にします。 -->
