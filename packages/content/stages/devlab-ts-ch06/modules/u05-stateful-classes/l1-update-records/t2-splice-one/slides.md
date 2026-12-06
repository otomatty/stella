---
sourceRefs: [SRC-mdn-js-array-splice-20261206, SRC-typescriptbook-object-oriented-class-field-initializers, SRC-typescriptbook-values-types-variables-array-spread-syntax-for-array, SRC-mdn-js-comparison-20261119, SRC-typescriptbook-statements-exception]
id: 5-1-2
title: 選んだ位置から取り出す
takeaway: "splice に開始位置と個数 1 を渡すと、その位置から 1 件を取り除けます。"
introduces: [splice]
requires: [フィールド, this, private]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 5-1-2 選んだ位置から取り出す

<!-- ノート: 町の図書室で、予約の控えをトレーから取り出します。 -->

---

# トレーの途中にある控えを渡す

控えは R4、R2、R7 の順に入っています。
窓口に来た利用者に渡すのは、2 番目の R2 です。

<!-- ノート: 予約の確認が済んだら、その控えを渡します。トレーには、まだ渡していない控えを残したいところです。 -->

---

# 覚えること

splice に開始位置と個数 1 を渡すと、その位置から 1 件を取り除けます。

`splice` は、指定した位置から要素を取り除くなど、元の配列の内容を変更するメソッドです。
取り除いた要素は配列で返ります。

<!-- ノート: 最初の引数に添字を書き、次の引数に個数を書きます。2 番目の控えは添字 1 なので、どちらの引数も 1 です。 -->

---

# 添字 1 から 1 件を取り除く

```ts
class HoldSlipTray {
  private readonly slipCodes: string[] = ["R4", "R2", "R7"];

  takeSecond(): string | undefined {
    const removed = this.slipCodes.splice(1, 1); // 2 番目を外す
    return removed[0]; // 取り除いた控えを返す
  }

  remainingCodes(): string[] {
    return [...this.slipCodes];
  }
}

const tray = new HoldSlipTray();
console.log(tray.takeSecond()); // => R2
console.log(tray.remainingCodes()); // => ["R4", "R7"]
```

<!-- ノート: splice が返す配列には R2 が入ります。その配列の添字 0 を読むと、控え番号の文字列を取り出せます。 -->

---

# 取り除いた控えと残った控えを分けて読む

| 読むもの | この例の値 |
| --- | --- |
| `splice(1, 1)` が返す配列 | `["R2"]` |
| `removed[0]` が返す値 | `"R2"` |
| 変更された元の配列 | `["R4", "R7"]` |

トレーに 1 件しかなければ、添字 1 には控えがありません。
そのとき `splice(1, 1)` は空配列を返し、`removed[0]` は `undefined` です。

参考資料は[MDN「Array.prototype.splice()」](https://developer.mozilla.org/ja/docs/Web/JavaScript/Reference/Global_Objects/Array/splice)です。説明とコード例は教材用に作成しています。

<!-- ノート: 取り出す控えが無い場合もあるため、takeSecond の戻り値の型には undefined も書きます。 -->

---

<!-- _class: summary -->
# まとめ

splice に開始位置と個数 1 を渡すと、その位置から 1 件を取り除けます。

<!-- ノート: splice に開始位置と個数 1 を渡すと、その位置から 1 件を取り除けます。 -->
