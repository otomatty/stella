---
sourceRefs: [SRC-typescriptbook-object-oriented-interface-implementing-interfaces, SRC-typescriptlang-handbook-interfaces-20261206, SRC-mdn-js-comparison-20261119, SRC-typescriptlang-handbook-parameter-properties-20261206, SRC-typescriptbook-object-oriented-class-constructor]
id: 3-1-2
title: クラスの形を確かめる
takeaway: "クラス名のあとに implements と型の名前を書くと、そのクラスが必要な項目を持つか確かめられます。"
introduces: [implements]
requires: [クラス, インターフェース, パラメータープロパティ]
header: "開発ラボG 事前課題 第1部"
---

<!-- _class: lead -->
# 3-1-2 クラスの形を確かめる

<!-- ノート: 町の図書室に個人用の閲覧ブースが加わります。受付では、そのブースも同じ方法で案内します。 -->

---

# 閲覧ブースを案内に加える

受付は `SeatLocation` の部屋コードを読んでいます。閲覧ブースは `ReadingBooth` クラスで表します。

<!-- ノート: 新しいクラスの値からも、受付が使う部屋コードを読めるようにします。 -->

---

# 覚えること

クラス名のあとに implements と型の名前を書くと、そのクラスが必要な項目を持つか確かめられます。

<!-- ノート: implements の後ろに SeatLocation を書きます。TypeScript はクラスの宣言を確認し、必要な項目が欠けていれば型エラーを出します。 -->

---

# 閲覧ブースに部屋コードを持たせる

```ts
interface SeatLocation {
  roomCode: string;
}

class ReadingBooth implements SeatLocation {
  constructor(public roomCode: string) {}
}
const booth: SeatLocation = new ReadingBooth("R2");
console.log(booth.roomCode); // => R2
```

<!-- ノート: コンストラクタの public roomCode で公開フィールドを用意します。作った閲覧ブースを SeatLocation 型の変数に入れ、R2 を読み取れます。 -->

---

# 照合する項目を確認する

`implements SeatLocation` はクラスの宣言を照合する指定です。

`roomCode` はクラス側で用意し、文字列を入れます。

参考資料は[サバイバルTypeScriptの「インターフェースを実装する」](https://typescriptbook.jp/reference/object-oriented/interface/implementing-interfaces)です。説明とコード例は教材用に作成しています。

<!-- ノート: 部屋コードを用意している行はコンストラクタです。implements を付けると、必要な項目が揃っているかをクラスを書いた場所で確かめられます。 -->

---

<!-- _class: summary -->
# まとめ

クラス名のあとに implements と型の名前を書くと、そのクラスが必要な項目を持つか確かめられます。

<!-- ノート: クラス名のあとに implements と型の名前を書くと、そのクラスが必要な項目を持つか確かめられます。 -->
