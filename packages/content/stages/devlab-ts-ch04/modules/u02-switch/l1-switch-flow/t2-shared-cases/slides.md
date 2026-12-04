---
sourceRefs: [SRC-typescriptbook-statements-switch, SRC-typescriptbook-statements-switch-fallthrough, SRC-typescriptbook-statements-exception, SRC-mdn-js-switch-20261130, SRC-mdn-js-return-20261119]
id: 2-1-2
title: 複数の case から同じ処理へ進む
takeaway: "同じ案内を返す候補は、空の case を続けて書き、最後の候補に処理をまとめます。"
introduces: [case, フォールスルー]
requires: [switch, default]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 2-1-2 複数の case から同じ処理へ進む

<!-- ノート: 町の図書室で、申請方法に応じた案内を返します。同じ案内を返す申請方法が二つあります。 -->

---

# 二つの方法で同じ窓口を使う

紙の申込書でも、窓口で口頭で申請する場合でも、受付で手続きします。
ウェブ申請だけは、送信ページを案内します。

<!-- ノート: 紙と口頭で同じ案内を使います。案内を書き換えるときに、直す場所を一つにまとめたい場面です。 -->

---

# 覚えること

同じ案内を返す候補は、空の case を続けて書き、最後の候補に処理をまとめます。

`case` は候補の値と処理を始める位置を示します。
一致した位置から次の `case` まで処理が続くことを、フォールスルーと呼びます。

<!-- ノート: case は照合する候補と処理の開始位置を示します。一致した位置から、次の case に処理が続く動きをフォールスルーと呼びます。 -->

---

# 紙と口頭の案内を一か所に書く

```ts
function applyGuide(method: string): string {
  switch (method) {
    case "paper": // ここから次の行へ進む
    case "desk":
      return "受付へ";
    case "web":
      return "送信ページ";
    default:
      throw new Error("方法を確認");
  }
}
console.log(applyGuide("paper")); // => 受付へ
console.log(applyGuide("desk")); // => 受付へ
console.log(applyGuide("web")); // => 送信ページ
```

<!-- ノート: paper で一致すると、desk と照合し直さずに下の return へ進みます。desk で一致したときも同じ return から案内を返します。受講環境の lint では、処理を書いた case から次の節へそのまま流れると止まります。この例では空の case だけを続け、処理のある case は return で終えます。 -->

---

# 未登録の方法は default で拒む

| 呼び出し | 実行が始まる位置 | 結果 |
| --- | --- | --- |
| `applyGuide("paper")` | `case "paper":` の直後 | 受付へ |
| `applyGuide("desk")` | `case "desk":` の直後 | 受付へ |
| `applyGuide("web")` | `case "web":` の直後 | 送信ページ |
| `applyGuide("fax")` | `default:` の直後 | 例外（方法を確認） |

参考資料はサバイバルTypeScriptの[「switch文」](https://typescriptbook.jp/reference/statements/switch)、[「switchのフォールスルー問題」](https://typescriptbook.jp/reference/statements/switch-fallthrough)、[「例外処理」](https://typescriptbook.jp/reference/statements/exception)です。説明とコード例は教材用に作成しています。

<!-- ノート: fax はどの case にも一致しません。ここでは未登録の申請方法を受け付けないので、default の throw new Error で例外を投げ、案内は返しません。引数の型で候補が限られている課題では、型にある値をすべて case に並べて扱えます。 -->

---

<!-- _class: summary -->
# まとめ

同じ案内を返す候補は、空の case を続けて書き、最後の候補に処理をまとめます。

<!-- ノート: 同じ案内を返す候補は、空の case を続けて書き、最後の候補に処理をまとめます。 -->
