---
sourceRefs: [SRC-typescriptbook-object-oriented-class-class-inheritance, SRC-typescriptlang-tsconfig-noimplicitoverride-20261206, SRC-typescriptbook-object-oriented-class-methods, SRC-typescriptlang-handbook-overriding-methods-20261206]
id: 4-1-1
title: 親のメソッドを上書きする
takeaway: "子クラスで親のメソッドを上書きするときは、メソッド名の前に override を書きます。"
introduces: [override]
requires: [クラス, 親クラス, 子クラス, extends]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 4-1-1 親のメソッドを上書きする

<!-- ノート: 町の図書室では、閲覧ブースの種類に応じて利用できる時間が違います。 -->

---

# 通常のブースは 60 分まで

```ts
class BoothUse {
  maxMinutes(): number {
    return 60;
  }
}
```

静かなブースだけ、上限を 30 分にしたいときはどう書くでしょうか。

<!-- ノート: 受付は maxMinutes を呼んで上限を調べます。静かなブースにも同じ名前で問い合わせられる形を考えます。 -->

---

# 覚えること

子クラスで親のメソッドを上書きするときは、メソッド名の前に `override` を書きます。

<!-- ノート: override は、親と同じ名前のメソッドに子クラス用の処理を書く印です。上書きすると、子の値から呼んだときに子の処理が動きます。 -->

---

# 静かなブースは 30 分まで

```ts
class QuietBooth extends BoothUse {
  // maxMinutes(): number { return 30; } // 型エラー: override が必要
  override maxMinutes(): number {
    return 30;
  }
}
```

<!-- ノート: BoothUse の maxMinutes は 60 を返します。QuietBooth では同じ名前と戻り値の型を使い、返す値を 30 に変えます。 -->

---

# 同じメソッド名で上限を調べる

```ts
console.log(new BoothUse().maxMinutes()); // => 60
console.log(new QuietBooth().maxMinutes()); // => 30
```

課題では `noImplicitOverride` が有効です。親のメソッドを上書きする宣言には `override` が必要です。

説明とコード例は教材用に作成しています。[TypeScript TSConfig「noImplicitOverride」](https://www.typescriptlang.org/tsconfig/noImplicitOverride.html)

<!-- ノート: 上の二つはどちらも maxMinutes の呼び出しです。子のメソッドを、前のスライドのコメントにある宣言で置き換えると、型検査で止まります。 -->

---

<!-- _class: summary -->
# まとめ

子クラスで親のメソッドを上書きするときは、メソッド名の前に `override` を書きます。

<!-- ノート: 子クラスで親のメソッドを上書きするときは、メソッド名の前に override を書きます。 -->
